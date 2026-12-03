import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { parseRanges, computeGroups, ops } from './pdfOps';

// 1x1 transparent PNG
const PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

async function makePdf(pages: number): Promise<ArrayBuffer> {
  const d = await PDFDocument.create();
  for (let i = 0; i < pages; i++) d.addPage([200, 200]);
  const u8 = await d.save();
  return u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength) as ArrayBuffer;
}
async function count(bytes: Uint8Array): Promise<number> {
  const d = await PDFDocument.load(bytes);
  return d.getPageCount();
}

describe('parseRanges', () => {
  it('parses ranges and single pages to 0-based indices', () => {
    expect(parseRanges('1-2, 4', 5)).toEqual([[0, 1], [3]]);
  });
  it('clamps to the document and drops out-of-range pages', () => {
    expect(parseRanges('3-7', 5)).toEqual([[2, 3, 4]]);
    expect(parseRanges('8-10', 5)).toEqual([]);
  });
  it('normalizes reversed ranges', () => {
    expect(parseRanges('3-1', 5)).toEqual([[0, 1, 2]]);
  });
});

describe('computeGroups', () => {
  it('each page separately', () => {
    expect(computeGroups({ mode: 'each' }, 3)).toEqual([
      { indices: [0], label: '1' },
      { indices: [1], label: '2' },
      { indices: [2], label: '3' },
    ]);
  });
  it('every N pages', () => {
    const g = computeGroups({ mode: 'every', n: 2 }, 5);
    expect(g.map((x) => x.indices)).toEqual([[0, 1], [2, 3], [4]]);
    expect(g.map((x) => x.label)).toEqual(['1-2', '3-4', '5-5']);
  });
});

describe('ops.merge', () => {
  it('concatenates page counts in order', async () => {
    const out = await ops.merge([await makePdf(2), await makePdf(3)]);
    expect(await count(out)).toBe(5);
  });
});

describe('ops.split', () => {
  it('splits by ranges into named outputs', async () => {
    const out = await ops.split(await makePdf(5), { mode: 'ranges', ranges: '1-2, 4' });
    expect(out.map((o) => o.name)).toEqual(['pages-1-2.pdf', 'pages-4.pdf']);
    expect(await count(out[0].bytes)).toBe(2);
    expect(await count(out[1].bytes)).toBe(1);
  });
  it('splits each page separately', async () => {
    const out = await ops.split(await makePdf(3), { mode: 'each' });
    expect(out).toHaveLength(3);
  });
});

describe('ops.rotate', () => {
  it('rotates every page by the given angle', async () => {
    const out = await ops.rotate(await makePdf(1), 90);
    const d = await PDFDocument.load(out);
    expect(d.getPage(0).getRotation().angle).toBe(90);
  });
  it('normalizes angles into 0-359', async () => {
    const out = await ops.rotate(await makePdf(1), 450);
    const d = await PDFDocument.load(out);
    expect(d.getPage(0).getRotation().angle).toBe(90);
  });
});

describe('ops.addPageNumbers', () => {
  it('keeps the page count and returns a valid PDF', async () => {
    const out = await ops.addPageNumbers(await makePdf(2), {
      position: 'bottom-center',
      format: 'n-of-total',
      startAt: 1,
    });
    expect(await count(out)).toBe(2);
    expect(out.byteLength).toBeGreaterThan(0);
  });
});

describe('ops.imagesToPdf', () => {
  it('matches image size when fit is "image"', async () => {
    const png = Uint8Array.from(Buffer.from(PNG_B64, 'base64'));
    const ab = png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
    const out = await ops.imagesToPdf([{ bytes: ab, kind: 'png' }], { fit: 'image' });
    const d = await PDFDocument.load(out);
    expect(d.getPageCount()).toBe(1);
    expect(d.getPage(0).getSize().width).toBeCloseTo(1, 0);
  });
  it('places images on A4 when fit is "a4"', async () => {
    const png = Uint8Array.from(Buffer.from(PNG_B64, 'base64'));
    const ab = png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
    const out = await ops.imagesToPdf(
      [
        { bytes: ab, kind: 'png' },
        { bytes: ab, kind: 'png' },
      ],
      { fit: 'a4' }
    );
    const d = await PDFDocument.load(out);
    expect(d.getPageCount()).toBe(2);
    expect(d.getPage(0).getSize().width).toBeCloseTo(595.28, 1);
  });
});
