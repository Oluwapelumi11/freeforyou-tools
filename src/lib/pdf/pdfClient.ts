import * as Comlink from 'comlink';
import type { PdfApi } from './pdfOps';

let api: Comlink.Remote<PdfApi> | null = null;

// Lazily spin up the PDF Web Worker the first time a tool needs it, so the
// page itself loads with no heavy PDF code on the main thread.
export function getPdfApi(): Comlink.Remote<PdfApi> {
  if (!api) {
    const worker = new Worker(new URL('./pdfWorker.ts', import.meta.url), {
      type: 'module',
    });
    api = Comlink.wrap<PdfApi>(worker);
  }
  return api;
}
