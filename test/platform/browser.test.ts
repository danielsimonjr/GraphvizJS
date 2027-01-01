// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createBrowserApi } from '../../src/platform/browser';
import { RECENT_FILES_KEY } from '../../src/recent/recent-files';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('browser platform', () => {
  it('persists sessions without persisting recent file names or unscoped keys', async () => {
    const api = createBrowserApi();
    localStorage.setItem('session', 'other');
    await api.storeSet('session', { tabs: ['a'] });
    await api.storeSet(RECENT_FILES_KEY, ['graph.dot']);
    const restored = createBrowserApi();
    expect(await restored.storeGet('session')).toEqual({ tabs: ['a'] });
    expect(await restored.storeGet(RECENT_FILES_KEY)).toBeUndefined();
    await restored.storeDelete('session');
    expect(await api.storeGet('session')).toBeUndefined();
    expect(localStorage.getItem('session')).toBe('other');
  });

  it('keeps working if persistent storage is disabled', async () => {
    vi.stubGlobal('localStorage', undefined);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const api = createBrowserApi();
    expect(await api.storeGet('k')).toBeUndefined();
    await api.storeSet('k', 7);
    expect(await api.storeGet('k')).toBe(7);
    await api.storeDelete('k');
    expect(await api.storeGet('k')).toBeUndefined();
  });

  it('uses the selected file and respects file dialog cancellation', async () => {
    const api = createBrowserApi();
    vi.spyOn(HTMLInputElement.prototype, 'click')
      .mockImplementationOnce(function (this: HTMLInputElement) {
        expect(this.accept).toBe('.dot,.gv');
        Object.defineProperty(this, 'files', {
          value: [{ name: 'g.gv', text: async () => 'graph {}' }],
        });
        this.dispatchEvent(new Event('change'));
      })
      .mockImplementationOnce(function (this: HTMLInputElement) {
        this.dispatchEvent(new Event('cancel'));
      });
    const filters = [{ name: 'DOT', extensions: ['dot', 'gv'] }];
    expect(await api.openTextFile(filters)).toEqual({ path: 'g.gv', content: 'graph {}' });
    expect(await api.readTextFile('g.gv')).toBe('graph {}');
    expect(await api.openTextFile(filters)).toBeNull();
    const opts = { defaultPath: 'diagram.dot', filters };
    vi.spyOn(window, 'prompt')
      .mockReturnValueOnce('test')
      .mockReturnValueOnce('test.gv')
      .mockReturnValueOnce(null);
    expect(await api.pickSavePath(opts)).toBe('test.dot');
    expect(await api.pickSavePath(opts)).toBe('test.gv');
    expect(await api.pickSavePath(opts)).toBeNull();
  });

  it('downloads DOT and binary exports and releases their blob URLs', async () => {
    vi.useFakeTimers();
    const downloads: string[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement
    ) {
      downloads.push(this.download);
    });
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL: () => 'blob:demo', revokeObjectURL });
    const api = createBrowserApi();
    await api.writeTextFile('demo.dot', 'digraph {}');
    await api.writeBinaryFile('demo.svg', new Uint8Array([1]));
    expect(await api.readTextFile('demo.dot')).toBe('digraph {}');
    expect(downloads).toEqual(['demo.dot', 'demo.svg']);
    vi.runAllTimers();
    expect(revokeObjectURL).toHaveBeenCalledTimes(2);
  });

  it('renders and exports a valid SVG without executable links', async () => {
    const api = createBrowserApi();
    const dot = 'digraph { a [URL="javascript:alert(1)"]; a -> b }';
    const svg = new TextDecoder().decode(await api.exportRender(dot, 'dot', 'svg'));
    expect(svg).not.toContain('javascript:');
    const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml');
    expect(parsed.documentElement.localName).toBe('svg');
    expect(parsed.querySelectorAll('.node')).toHaveLength(2);
  });
});
