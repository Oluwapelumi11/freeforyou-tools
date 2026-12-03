import * as Comlink from 'comlink';
import { ops } from './pdfOps';

// The Web Worker entry: expose the pure PDF operations over Comlink so the
// main thread can call them without blocking the UI.
Comlink.expose(ops);
