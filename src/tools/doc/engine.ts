import { CURRENCIES, formatMoney } from '../../lib/currency';
import type { DocConfig } from './configs';

export interface LineItem {
  description: string;
  qty: number;
  rate: number;
}

export interface DocData {
  logo: string | null;
  fromName: string;
  fromDetails: string;
  billName: string;
  billDetails: string;
  number: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  items: LineItem[];
  discount: number;
  taxRate: number;
  shipping: number;
  notes: string;
  terms: string;
}

export interface Totals {
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  taxRate: number;
}

function num(v: unknown): number {
  const n = parseFloat(String(v));
  return Number.isFinite(n) ? n : 0;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function computeTotals(d: DocData): Totals {
  const subtotal = d.items.reduce((s, it) => s + num(it.qty) * num(it.rate), 0);
  const discount = Math.min(num(d.discount), subtotal);
  const taxable = Math.max(0, subtotal - discount);
  const taxRate = num(d.taxRate);
  const tax = taxable * (taxRate / 100);
  const shipping = num(d.shipping);
  const total = taxable + tax + shipping;
  return { subtotal, discount, tax, shipping, total, taxRate };
}

const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T | null;

function esc(s: string): string {
  return (s || '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string)
  );
}
function nl2br(s: string): string {
  return esc(s).replace(/\n/g, '<br>');
}

export function initDocTool(config: DocConfig): void {
  const root = $('doc-tool');
  if (!root) return;

  function defaultData(): DocData {
    return {
      logo: null,
      fromName: '',
      fromDetails: '',
      billName: '',
      billDetails: '',
      number: config.defaultNumber,
      issueDate: todayISO(),
      dueDate: '',
      currency: 'USD',
      items: [{ description: '', qty: 1, rate: 0 }],
      discount: 0,
      taxRate: 0,
      shipping: 0,
      notes: '',
      terms: '',
    };
  }

  let data: DocData = load();

  const currencySel = $('currency') as HTMLSelectElement | null;
  if (currencySel) {
    currencySel.innerHTML = CURRENCIES.map(
      (c) => `<option value="${c.code}">${c.code} — ${c.name}</option>`
    ).join('');
  }

  const fields: Array<[string, keyof DocData]> = [
    ['from-name', 'fromName'],
    ['from-details', 'fromDetails'],
    ['bill-name', 'billName'],
    ['bill-details', 'billDetails'],
    ['inv-number', 'number'],
    ['issue-date', 'issueDate'],
    ['due-date', 'dueDate'],
    ['currency', 'currency'],
    ['discount', 'discount'],
    ['tax-rate', 'taxRate'],
    ['shipping', 'shipping'],
    ['notes', 'notes'],
    ['terms', 'terms'],
  ];
  const numKeys: Array<keyof DocData> = ['discount', 'taxRate', 'shipping'];

  const itemsBody = $('items') as HTMLTableSectionElement | null;
  const preview = $('preview');
  const logoInput = $('logo') as HTMLInputElement | null;

  function hydrateInputs() {
    for (const [id, key] of fields) {
      const el = $(id) as HTMLInputElement | null;
      if (el) el.value = String((data as Record<string, unknown>)[key] ?? '');
    }
    renderItems();
    renderLogo();
  }

  function renderItems() {
    if (!itemsBody) return;
    itemsBody.innerHTML = data.items
      .map(
        (it, i) => `
      <tr data-index="${i}">
        <td><input type="text" data-field="description" value="${esc(it.description)}" placeholder="Item description" aria-label="Description"></td>
        <td><input type="number" data-field="qty" value="${it.qty}" min="0" step="any" aria-label="Quantity"></td>
        <td><input type="number" data-field="rate" value="${it.rate}" min="0" step="any" aria-label="Rate"></td>
        <td class="amt">${formatMoney(num(it.qty) * num(it.rate), data.currency)}</td>
        <td><button type="button" class="row-del" data-index="${i}" aria-label="Remove item">✕</button></td>
      </tr>`
      )
      .join('');
  }

  function renderLogo() {
    const wrap = $('logo-preview');
    if (wrap) wrap.innerHTML = data.logo ? `<img src="${data.logo}" alt="Logo preview">` : '';
    const clearBtn = $('logo-clear') as HTMLButtonElement | null;
    if (clearBtn) clearBtn.hidden = !data.logo;
  }

  function renderPreview() {
    if (!preview) return;
    const t = computeTotals(data);
    const money = (x: number) => formatMoney(x, data.currency);
    const rows = data.items
      .filter((it) => it.description || num(it.qty) || num(it.rate))
      .map(
        (it) =>
          `<tr><td>${esc(it.description)}</td><td class="r">${it.qty}</td><td class="r">${money(
            num(it.rate)
          )}</td><td class="r">${money(num(it.qty) * num(it.rate))}</td></tr>`
      )
      .join('');
    preview.innerHTML = `
      <div class="pv">
        <div class="pv-top">
          <div class="pv-logo">${data.logo ? `<img src="${data.logo}" alt="">` : ''}</div>
          <div class="pv-ttl">
            <div class="pv-h">${config.heading}</div>
            <div class="pv-meta">
              <div>${esc(data.number)}</div>
              ${data.issueDate ? `<div>${config.date1Word} ${esc(data.issueDate)}</div>` : ''}
              ${config.date2Label && data.dueDate ? `<div>${config.date2Word} ${esc(data.dueDate)}</div>` : ''}
            </div>
          </div>
        </div>
        <div class="pv-parties">
          <div><div class="pv-lbl">From</div><div class="pv-nm">${esc(data.fromName) || '—'}</div><div class="pv-sub">${nl2br(
            data.fromDetails
          )}</div></div>
          <div><div class="pv-lbl">${config.billToLabel}</div><div class="pv-nm">${esc(data.billName) || '—'}</div><div class="pv-sub">${nl2br(
            data.billDetails
          )}</div></div>
        </div>
        <table class="pv-items">
          <thead><tr><th>Description</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="4" class="pv-empty">No items yet</td></tr>'}</tbody>
        </table>
        <div class="pv-tot">
          <div><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
          ${t.discount ? `<div><span>Discount</span><span>−${money(t.discount)}</span></div>` : ''}
          ${t.taxRate ? `<div><span>Tax (${t.taxRate}%)</span><span>${money(t.tax)}</span></div>` : ''}
          ${t.shipping ? `<div><span>Shipping</span><span>${money(t.shipping)}</span></div>` : ''}
          <div class="pv-grand"><span>${config.grandTotalLabel}</span><span>${money(t.total)}</span></div>
        </div>
        ${data.notes ? `<div class="pv-note"><div class="pv-lbl">Notes</div><div>${nl2br(data.notes)}</div></div>` : ''}
        ${data.terms ? `<div class="pv-note"><div class="pv-lbl">Terms</div><div>${nl2br(data.terms)}</div></div>` : ''}
      </div>`;
  }

  function refresh() {
    renderPreview();
    save();
  }

  for (const [id, key] of fields) {
    const el = $(id);
    if (!el) continue;
    el.addEventListener('input', () => {
      const input = el as HTMLInputElement;
      (data as Record<string, unknown>)[key] = numKeys.includes(key) ? num(input.value) : input.value;
      if (id === 'currency') renderItems();
      refresh();
    });
  }

  if (itemsBody) {
    itemsBody.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      const field = target.dataset.field;
      if (!field) return;
      const tr = target.closest('tr') as HTMLTableRowElement | null;
      if (!tr) return;
      const i = Number(tr.dataset.index);
      if (field === 'description') data.items[i].description = target.value;
      else if (field === 'qty') data.items[i].qty = num(target.value);
      else if (field === 'rate') data.items[i].rate = num(target.value);
      const amt = tr.querySelector('.amt');
      if (amt)
        amt.textContent = formatMoney(num(data.items[i].qty) * num(data.items[i].rate), data.currency);
      refresh();
    });
    itemsBody.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest('.row-del') as HTMLElement | null;
      if (!btn) return;
      data.items.splice(Number(btn.dataset.index), 1);
      if (data.items.length === 0) data.items.push({ description: '', qty: 1, rate: 0 });
      renderItems();
      refresh();
    });
  }

  $('add-item')?.addEventListener('click', () => {
    data.items.push({ description: '', qty: 1, rate: 0 });
    renderItems();
    refresh();
  });

  logoInput?.addEventListener('change', () => {
    const file = logoInput.files?.[0];
    if (!file) return;
    if (!/image\/(png|jpe?g)/.test(file.type)) {
      toast('Please use a PNG or JPG logo');
      logoInput.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast('Logo must be under 2 MB');
      logoInput.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      data.logo = String(reader.result);
      renderLogo();
      refresh();
    };
    reader.readAsDataURL(file);
  });
  $('logo-clear')?.addEventListener('click', () => {
    data.logo = null;
    if (logoInput) logoInput.value = '';
    renderLogo();
    refresh();
  });

  $('save-tpl')?.addEventListener('click', () => {
    save();
    toast('Saved to this browser');
  });

  $('reset')?.addEventListener('click', () => {
    data = defaultData();
    hydrateInputs();
    refresh();
    toast('Reset');
  });

  const dl = $('download-pdf') as HTMLButtonElement | null;
  dl?.addEventListener('click', async () => {
    dl.disabled = true;
    const label = dl.textContent;
    dl.textContent = 'Generating…';
    try {
      const { buildDocPdf } = await import('./pdf');
      const bytes = await buildDocPdf(config, data, computeTotals(data));
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${config.kind}-${(data.number || 'draft').replace(/[^\w.-]+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (err) {
      console.error(err);
      toast('Could not generate the PDF');
    } finally {
      dl.disabled = false;
      dl.textContent = label || 'Download PDF';
    }
  });

  function save() {
    try {
      localStorage.setItem(config.storageKey, JSON.stringify(data));
    } catch {
      /* storage unavailable */
    }
  }
  function load(): DocData {
    try {
      const raw = localStorage.getItem(config.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DocData>;
        return {
          ...defaultData(),
          ...parsed,
          items: parsed.items && parsed.items.length ? parsed.items : defaultData().items,
        };
      }
    } catch {
      /* ignore */
    }
    return defaultData();
  }

  let toastTimer = 0;
  function toast(msg: string) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('show'), 2200);
  }

  hydrateInputs();
  renderPreview();
}
