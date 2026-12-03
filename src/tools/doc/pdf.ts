import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { formatMoney } from '../../lib/currency';
import type { DocData, Totals } from './engine';
import type { DocConfig } from './configs';

export async function buildDocPdf(
  config: DocConfig,
  d: DocData,
  totals: Totals
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const M = 48;
  const right = width - M;
  const ink = rgb(0.05, 0.05, 0.07);
  const muted = rgb(0.42, 0.42, 0.48);
  const lineCol = rgb(0.84, 0.85, 0.88);
  const accent = rgb(0.23, 0.36, 0.86);
  const money = (x: number) => formatMoney(x, d.currency);

  const text = (s: string, x: number, y: number, size: number, f: PDFFont = font, color = ink) =>
    page.drawText(s || '', { x, y, size, font: f, color });
  const textR = (s: string, xR: number, y: number, size: number, f: PDFFont = font, color = ink) => {
    const w = f.widthOfTextAtSize(s || '', size);
    page.drawText(s || '', { x: xR - w, y, size, font: f, color });
  };
  const hline = (y: number, color = lineCol) =>
    page.drawLine({ start: { x: M, y }, end: { x: right, y }, thickness: 1, color });

  // Helvetica/WinAnsi cannot encode many Unicode characters (smart quotes,
  // the minus sign, non-Latin scripts). Normalize user text so a stray
  // character never crashes PDF generation. Proper fix later: embed a
  // Unicode font via fontkit.
  const safe = (s: string): string =>
    (s || '')
      .replace(/[‒–—―−]/g, '-')
      .replace(/[‘’‚‛]/g, "'")
      .replace(/[“”„‟]/g, '"')
      .replace(/…/g, '...')
      .replace(/[^\x00-\xff]/g, '?');

  function wrap(s: string, f: PDFFont, size: number, maxW: number): string[] {
    const out: string[] = [];
    for (const raw of (s || '').split('\n')) {
      const words = raw.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        out.push('');
        continue;
      }
      let cur = '';
      for (const w of words) {
        const t = cur ? cur + ' ' + w : w;
        if (f.widthOfTextAtSize(t, size) > maxW && cur) {
          out.push(cur);
          cur = w;
        } else {
          cur = t;
        }
      }
      if (cur) out.push(cur);
    }
    return out;
  }

  let y = height - M;

  // Header: logo + heading + meta
  if (d.logo) {
    try {
      const parts = d.logo.split(',');
      const meta = parts[0] || '';
      const b64 = parts[1] || '';
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      const img = meta.includes('png') ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
      const maxW = 140;
      const maxH = 56;
      const scale = Math.min(maxW / img.width, maxH / img.height, 1);
      page.drawImage(img, {
        x: M,
        y: y - img.height * scale,
        width: img.width * scale,
        height: img.height * scale,
      });
    } catch {
      /* skip an unreadable logo */
    }
  }
  textR(config.heading, right, y - 10, 26, bold, accent);
  let my = y - 30;
  textR(safe(d.number), right, my, 10, font, muted);
  my -= 14;
  if (d.issueDate) {
    textR(`${config.date1Word} ${d.issueDate}`, right, my, 10, font, muted);
    my -= 14;
  }
  if (config.date2Label && d.dueDate) {
    textR(`${config.date2Word} ${d.dueDate}`, right, my, 10, font, muted);
    my -= 14;
  }

  y = Math.min(y - 72, my) - 24;

  // Parties
  const colR = M + 300;
  text('FROM', M, y, 8, bold, muted);
  text(config.billToLabel.toUpperCase(), colR, y, 8, bold, muted);
  y -= 16;
  text(safe(d.fromName) || '-', M, y, 12, bold);
  text(safe(d.billName) || '-', colR, y, 12, bold);
  y -= 15;
  const fromLines = wrap(safe(d.fromDetails), font, 10, 270);
  const billLines = wrap(safe(d.billDetails), font, 10, 230);
  const n = Math.max(fromLines.length, billLines.length);
  for (let i = 0; i < n; i++) {
    if (fromLines[i]) text(fromLines[i], M, y, 10, font, muted);
    if (billLines[i]) text(billLines[i], colR, y, 10, font, muted);
    y -= 13;
  }

  y -= 18;

  // Items header
  const xDesc = M;
  const xQty = M + 320;
  const xRate = M + 410;
  const xAmt = right;
  text('DESCRIPTION', xDesc, y, 8, bold, muted);
  textR('QTY', xQty + 20, y, 8, bold, muted);
  textR('RATE', xRate + 20, y, 8, bold, muted);
  textR('AMOUNT', xAmt, y, 8, bold, muted);
  y -= 8;
  hline(y);
  y -= 16;

  for (const it of d.items) {
    if (!it.description && !it.qty && !it.rate) continue;
    const descLines = wrap(safe(it.description), font, 10, 300);
    const rowH = Math.max(descLines.length * 13, 13);
    descLines.forEach((ln, i) => text(ln, xDesc, y - i * 13, 10));
    textR(String(it.qty), xQty + 20, y, 10);
    textR(money(it.rate), xRate + 20, y, 10);
    textR(money(it.qty * it.rate), xAmt, y, 10);
    y -= rowH + 8;
    if (y < 150) break; // v1: keep to one page; most documents fit
  }

  y -= 2;
  hline(y);
  y -= 20;

  // Totals
  const tl = right - 220;
  const totalRow = (label: string, val: string, big = false, color = ink) => {
    text(label, tl, y, big ? 11 : 10, big ? bold : font, big ? ink : muted);
    textR(val, right, y, big ? 12 : 10, big ? bold : font, color);
    y -= big ? 20 : 15;
  };
  totalRow('Subtotal', money(totals.subtotal));
  if (totals.discount) totalRow('Discount', '-' + money(totals.discount));
  if (totals.taxRate) totalRow(`Tax (${totals.taxRate}%)`, money(totals.tax));
  if (totals.shipping) totalRow('Shipping', money(totals.shipping));
  page.drawLine({ start: { x: tl, y: y + 6 }, end: { x: right, y: y + 6 }, thickness: 1, color: lineCol });
  totalRow(config.grandTotalLabel, money(totals.total), true, accent);

  y -= 12;

  const block = (label: string, body: string) => {
    if (!body) return;
    text(label.toUpperCase(), M, y, 8, bold, muted);
    y -= 14;
    for (const ln of wrap(safe(body), font, 10, right - M)) {
      text(ln, M, y, 10, font, muted);
      y -= 13;
    }
    y -= 8;
  };
  block('Notes', d.notes);
  block('Terms', d.terms);

  return await doc.save();
}
