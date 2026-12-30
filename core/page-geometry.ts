import type { PdfExportOptions } from './types.js';

/** CSS px are 96 dpi; PDF points are 72 dpi. */
const PX_TO_PT = 72 / 96;
const STANDARD_MARGIN_PT = 24;

/** Page sizes in pt, portrait convention (short edge x long edge). */
const PAGE_PT: Record<'letter' | 'a4', { short: number; long: number }> = {
  letter: { short: 612, long: 792 },
  a4: { short: 595.28, long: 841.89 },
};

/**
 * The page size, orientation, and diagram rectangle for a PDF page, in points.
 */
export interface PageGeometry {
  pageWidth: number;
  pageHeight: number;
  orientation: 'portrait' | 'landscape';
  draw: { x: number; y: number; width: number; height: number };
}

/**
 * Pure geometry: diagram size in px + options → PDF page + draw rect (all in pt).
 *
 * `fit` makes the page exactly the diagram bounds (no whitespace). `standard`
 * scales the diagram to fit a Letter/A4 page inside a margin and centers it,
 * allowing upscale so small diagrams fill the page.
 */
export function computePageGeometry(
  widthPx: number,
  heightPx: number,
  options: PdfExportOptions
): PageGeometry {
  const dw = widthPx * PX_TO_PT;
  const dh = heightPx * PX_TO_PT;

  if (options.mode === 'fit') {
    // The page is the diagram bounds exactly (no whitespace). Note: a very large
    // diagram (> ~19200px) yields a page over the PDF spec's default 14400pt max,
    // which some viewers clamp; this is inherent to "fit exactly" and matches the
    // uncapped PNG export. Use "standard page" for guaranteed-portable output.
    return {
      pageWidth: dw,
      pageHeight: dh,
      orientation: dw >= dh ? 'landscape' : 'portrait',
      draw: { x: 0, y: 0, width: dw, height: dh },
    };
  }

  const orientation: 'portrait' | 'landscape' =
    options.orientation === 'auto' ? (dw > dh ? 'landscape' : 'portrait') : options.orientation;
  const { short, long } = PAGE_PT[options.pageSize];
  const pageWidth = orientation === 'landscape' ? long : short;
  const pageHeight = orientation === 'landscape' ? short : long;

  const availW = pageWidth - STANDARD_MARGIN_PT * 2;
  const availH = pageHeight - STANDARD_MARGIN_PT * 2;
  const scale = Math.min(availW / dw, availH / dh); // allow upscale
  const drawW = dw * scale;
  const drawH = dh * scale;
  return {
    pageWidth,
    pageHeight,
    orientation,
    draw: {
      x: (pageWidth - drawW) / 2,
      y: (pageHeight - drawH) / 2,
      width: drawW,
      height: drawH,
    },
  };
}
