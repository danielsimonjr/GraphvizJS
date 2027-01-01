import DOMPurify from 'dompurify';
import { normalizeSvg } from '../../core/normalize-svg';
import { computePageGeometry } from '../../core/page-geometry';
import { renderSvg as renderDotToSvg } from '../preview/layout';
import type { GraphvizApi } from './contract';

/** DOT attributes can include arbitrary links and SVG content. */
export const renderSvg: GraphvizApi['renderSvg'] = async (dot, engine) => {
  const raw = await renderDotToSvg(dot, engine);
  return DOMPurify.sanitize(raw, {
    USE_PROFILES: { svg: true },
    FORBID_TAGS: ['style', 'image'],
    FORBID_ATTR: ['style'],
  });
};

async function rasterize(svg: string, width: number, height: number, scale: number) {
  const image = new Image();
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    const factor = scale * Math.max(1, 512 / width, 512 / height);
    canvas.width = Math.round(width * factor);
    canvas.height = Math.round(height * factor);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable.');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw new Error('Cannot encode PNG.');
    return new Uint8Array(await png.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Browser encoders keep jsdom, node-canvas and native resvg out of the web app. */
export const exportRender: GraphvizApi['exportRender'] = async (dot, engine, format, options) => {
  const { svg, width, height } = normalizeSvg(await renderSvg(dot, engine));
  if (format === 'svg') return new TextEncoder().encode(svg);
  if (format !== 'pdf') return rasterize(svg, width, height, format === 'pngx2' ? 2 : 1);

  const [{ jsPDF }, { svg2pdf }] = await Promise.all([import('jspdf'), import('svg2pdf.js')]);
  const page = computePageGeometry(
    width,
    height,
    options ?? {
      mode: 'fit',
      pageSize: 'letter',
      orientation: 'auto',
    }
  );
  const document = new jsPDF({
    orientation: page.orientation,
    unit: 'pt',
    format: [page.pageWidth, page.pageHeight],
  });
  const root = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
  if (root.localName !== 'svg') throw new Error('Invalid SVG passed to PDF export.');
  await svg2pdf(root, document, page.draw);
  return new Uint8Array(document.output('arraybuffer'));
};
