import { graphStats } from '../../core/browser-graph-stats';
import { buildDotVocabulary } from '../../core/dot-vocab';
import { formatDot } from '../../core/format';
import { version } from '../../package.json';
import { validateDiagram } from '../preview/layout';
import { MAX_RECENT, RECENT_FILES_KEY } from '../recent/recent-files';
import { exportRender, renderSvg } from './browser-export';
import type { GraphvizApi } from './contract';

function download(path: string, blob: Blob) {
  const link = document.createElement('a');
  link.download = path;
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.click();
  // Let the browser begin reading the blob before releasing the URL.
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

const namespace = 'graphvizjs:editor:';

/** Implement the preload contract without filesystem or Electron privileges. */
export function createBrowserApi(): GraphvizApi {
  // A browser exposes file names without directory paths or permission to reopen.
  // Keep snapshots and the matching recent-file list only while this page is open.
  const files = new Map<string, string>();
  function remember(path: string, content: string) {
    files.delete(path);
    files.set(path, content);
    if (files.size > MAX_RECENT) files.delete(files.keys().next().value!);
  }

  // A blocked storage origin or quota exhaustion should not disable editing.
  const fallback = new Map<string, unknown>();
  return {
    async openTextFile(filters) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = filters
        .flatMap((f) => f.extensions)
        .filter((e) => e !== '*')
        .map((e) => '.' + e)
        .join(',');
      const file = await new Promise<File | null>((resolve) => {
        input.onchange = () => resolve(input.files?.[0] ?? null);
        input.oncancel = () => resolve(null);
        input.click();
      });
      if (!file) return null;
      const content = await file.text();
      remember(file.name, content);
      return { path: file.name, content };
    },
    async pickSavePath({ defaultPath, filters }) {
      const name = window.prompt('Download as', defaultPath)?.trim();
      if (!name) return null;
      const extensions = filters[0].extensions;
      return extensions.some((e) => name.toLowerCase().endsWith('.' + e))
        ? name
        : name + '.' + extensions[0];
    },
    async readTextFile(path) {
      return files.get(path) ?? null;
    },
    async writeTextFile(path, content) {
      download(path, new Blob([content], { type: 'text/plain;charset=utf-8' }));
      remember(path, content);
    },
    async writeBinaryFile(path, bytes) {
      const type = path.toLowerCase().endsWith('.pdf')
        ? 'application/pdf'
        : path.toLowerCase().endsWith('.svg')
          ? 'image/svg+xml'
          : 'image/png';
      download(path, new Blob([new Uint8Array(bytes)], { type }));
    },
    async storeGet<T>(key: string) {
      if (fallback.has(key)) return fallback.get(key) as T | undefined;
      try {
        const json = localStorage.getItem(namespace + key);
        return json === null ? undefined : (JSON.parse(json) as T);
      } catch {
        return undefined;
      }
    },
    async storeSet(key, value) {
      if (key === RECENT_FILES_KEY) {
        fallback.set(key, value);
        return;
      }
      try {
        localStorage.setItem(namespace + key, JSON.stringify(value));
        fallback.delete(key);
      } catch {
        fallback.set(key, value);
        console.warn('Browser storage unavailable. Download your diagram before leaving.');
      }
    },
    async storeDelete(key) {
      fallback.delete(key);
      try {
        localStorage.removeItem(namespace + key);
      } catch {
        fallback.set(key, undefined);
      }
    },
    async confirm(message) {
      return window.confirm(message);
    },
    async openExternal(url) {
      if (new URL(url).protocol === 'https:') window.open(url, '_blank', 'noopener,noreferrer');
    },
    async appInfo() {
      return { name: 'GraphvizJS', version };
    },
    // Browsers have neither a native application menu nor filesystem watchers.
    setWatchedPaths: async () => undefined,
    onFileChanged: () => () => undefined,
    onMenuAction: () => () => undefined,
    setMenuRecent: async () => undefined,
    setMenuTheme: async () => undefined,
    renderSvg,
    validateDiagram,
    formatDot: async (source) => formatDot(source),
    dotVocabulary: async () => buildDotVocabulary(),
    graphStats: async (source) => graphStats(source),
    exportRender,
  };
}
