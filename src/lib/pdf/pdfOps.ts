// Pure PDF operations (no Comlink / worker globals) so they can be unit-tested
// in Node. The worker (pdfWorker.ts) just exposes `ops` over Comlink.
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';

export interface SplitSpec {
  mode: 'each' | 'every' | 'ranges';
  n?: number;
  ranges?: string;
}
export interface SplitOutput {
  name: string;
  bytes: Uint8Array;
}
export type NumberPosition =
  | 'bottom-center'
  | 'bottom-right'
  | 'bottom-left'
  | 'top-center'
  | 'top-right'
  | 'top-left';
export interface PageNumberOpts {
  position: NumberPosition;
  format: 'n' | 'page-n' | 'n-of-total';
  startAt: number;
}
export interface ImageItem {
  bytes: ArrayBuffer;
  kind: 'png' | 'jpg';
}
export interface ImagesToPdfOpts {
  fit: 'a4' | 'image';
}

export function parseRanges(input: string, total: number): number[][] {
  const groups: number[][] = [];
  for (const part of input.split(',').map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      let a = parseInt(m[1], 10);
      let b = parseInt(m[2], 10);
      if (a > b) [a, b] = [b, a];
      const g: number[] = [];
      for (let p = a; p <= b; p++) if (p >= 1 && p <= total) g.push(p - 1);
      if (g.length) groups.push(g);
    } else {
      const p = parseInt(part, 10);
      if (p >= 1 && p <= total) groups.push([p - 1]);
    }
  }
  return groups;
}

export interface Group {
  indices: number[];
  label: string;
}
export function computeGroups(spec: SplitSpec, total: number): Group[] {
  if (spec.mode === 'each') {
    return Array.from({ length: total }, (_, i) => ({ indices: [i], label: String(i + 1) }));
  }
  if (spec.mode === 'every') {
    const n = Math.max(1, Math.floor(spec.n || 1));
    const out: Group[] = [];
    for (let i = 0; i < total; i += n) {
      const end = Math.min(i + n, total);
      const indices: number[] = [];
      for (let j = i; j < end; j++) indices.push(j);
      out.push({ indices, label: `${i + 1}-${end}` });
    }
    return out;
  }
  return parseRanges(spec.ranges || '', total).map((g) => ({
    indices: g,
    label: g.length > 1 ? `${g[0] + 1}-${g[g.length - 1] + 1}` : String(g[0] + 1),
  }));
}

const A4: [number, number] = [595.28, 841.89];

export const ops = {
  async pageCount(buffer: ArrayBuffer): Promise<number> {
    const d = await PDFDocument.load(buffer);
    return d.getPageCount();
  },

  async merge(buffers: ArrayBuffer[]): Promise<Uint8Array> {
    const out = await PDFDocument.create();
    for (const buf of buffers) {
      const src = await PDFDocument.load(buf);
      const pages = await out.copyPages(src, src.getPageIndices());
      pages.forEach((p) => out.addPage(p));
    }
    return out.save();
  },

  async split(buffer: ArrayBuffer, spec: SplitSpec): Promise<SplitOutput[]> {
    const src = await PDFDocument.load(buffer);
    const total = src.getPageCount();
    const groups = computeGroups(spec, total);
    const out: SplitOutput[] = [];
    for (const g of groups) {
      const d = await PDFDocument.create();
      const pages = await d.copyPages(src, g.indices);
      pages.forEach((p) => d.addPage(p));
      out.push({ name: `pages-${g.label}.pdf`, bytes: await d.save() });
    }
    return out;
  },

  async rotate(buffer: ArrayBuffer, deg: number): Promise<Uint8Array> {
    const d = await PDFDocument.load(buffer);
    for (const p of d.getPages()) {
      const a = (((p.getRotation().angle + deg) % 360) + 360) % 360;
      p.setRotation(degrees(a));
    }
    return d.save();
  },

  async addPageNumbers(buffer: ArrayBuffer, opts: PageNumberOpts): Promise<Uint8Array> {
    const d = await PDFDocument.load(buffer);
    const font = await d.embedFont(StandardFonts.Helvetica);
    const pages = d.getPages();
    const total = pages.length;
    const size = 10;
    const m = 28;
    pages.forEach((p, i) => {
      const num = (opts.startAt || 1) + i;
      const label =
        opts.format === 'n-of-total'
          ? `${num} / ${total}`
          : opts.format === 'page-n'
            ? `Page ${num}`
            : `${num}`;
      const { width, height } = p.getSize();
      const tw = font.widthOfTextAtSize(label, size);
      const pos = opts.position;
      const x = pos.endsWith('center')
        ? (width - tw) / 2
        : pos.endsWith('right')
          ? width - m - tw
          : m;
      const y = pos.startsWith('bottom') ? m : height - m - size;
      p.drawText(label, { x, y, size, font, color: rgb(0.3, 0.3, 0.3) });
    });
    return d.save();
  },

  async imagesToPdf(items: ImageItem[], opts: ImagesToPdfOpts): Promise<Uint8Array> {
    const d = await PDFDocument.create();
    for (const it of items) {
      const img = it.kind === 'png' ? await d.embedPng(it.bytes) : await d.embedJpg(it.bytes);
      if (opts.fit === 'image') {
        const page = d.addPage([img.width, img.height]);
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      } else {
        const margin = 36;
        const page = d.addPage(A4);
        const maxW = A4[0] - 2 * margin;
        const maxH = A4[1] - 2 * margin;
        const s = Math.min(maxW / img.width, maxH / img.height, 1);
        const w = img.width * s;
        const h = img.height * s;
        page.drawImage(img, { x: (A4[0] - w) / 2, y: (A4[1] - h) / 2, width: w, height: h });
      }
    }
    return d.save();
  },
};

export type PdfApi = typeof ops;
