import { formatBytes } from '../../lib/files';

export interface UIHelpers {
  setResult(html: string): void;
  clearResult(): void;
  toast(msg: string): void;
}

export interface FileToolOpts {
  multiple: boolean;
  accept?: 'pdf' | 'image';
  onFilesChanged?: (files: File[], ui: UIHelpers) => void;
  run: (files: File[], ui: UIHelpers) => Promise<void>;
}

function esc(s: string): string {
  return (s || '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string)
  );
}

export function initFileTool(opts: FileToolOpts): void {
  const root = document.getElementById('file-tool');
  if (!root) return;
  const drop = document.getElementById('drop')!;
  const input = document.getElementById('file-input') as HTMLInputElement;
  const listEl = document.getElementById('filelist')!;
  const runBtn = document.getElementById('run') as HTMLButtonElement;
  const clearBtn = document.getElementById('clear') as HTMLButtonElement;
  const resultEl = document.getElementById('result')!;

  let files: File[] = [];
  let toastTimer = 0;

  function toast(msg: string) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('show'), 2200);
  }

  const ui: UIHelpers = {
    setResult(html) {
      resultEl.innerHTML = html;
      resultEl.hidden = false;
    },
    clearResult() {
      resultEl.innerHTML = '';
      resultEl.hidden = true;
    },
    toast,
  };

  const accept = opts.accept ?? 'pdf';
  const icon = accept === 'image' ? 'IMG' : 'PDF';
  const isImage = (f: File) =>
    /image\/(png|jpe?g)/.test(f.type) || /\.(png|jpe?g)$/i.test(f.name);
  const isPdfFile = (f: File) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
  const isAccepted = (f: File) => (accept === 'image' ? isImage(f) : isPdfFile(f));
  const rejectMsg =
    accept === 'image' ? 'Please add a PNG or JPG image' : 'Please add a PDF file';

  function changed() {
    render();
    ui.clearResult();
    opts.onFilesChanged?.(files, ui);
  }

  function addFiles(fl: FileList | File[]) {
    const incoming = Array.from(fl).filter(isAccepted);
    if (incoming.length === 0) {
      toast(rejectMsg);
      return;
    }
    files = opts.multiple ? files.concat(incoming) : [incoming[0]];
    changed();
  }

  function render() {
    listEl.innerHTML = files
      .map(
        (f, i) => `
      <div class="file-row">
        <span class="file-ic">${icon}</span>
        <span class="file-nm">${esc(f.name)}</span>
        <span class="file-sz">${formatBytes(f.size)}</span>
        ${
          opts.multiple
            ? `<span class="reorder">
                 <button type="button" data-act="up" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move up">↑</button>
                 <button type="button" data-act="down" data-i="${i}" ${i === files.length - 1 ? 'disabled' : ''} aria-label="Move down">↓</button>
               </span>`
            : ''
        }
        <button type="button" data-act="del" data-i="${i}" class="file-del" aria-label="Remove">✕</button>
      </div>`
      )
      .join('');
    runBtn.disabled = files.length === 0;
    clearBtn.hidden = files.length === 0;
  }

  listEl.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button');
    if (!btn) return;
    const i = Number(btn.dataset.i);
    const act = btn.dataset.act;
    if (act === 'del') files.splice(i, 1);
    else if (act === 'up' && i > 0) [files[i - 1], files[i]] = [files[i], files[i - 1]];
    else if (act === 'down' && i < files.length - 1)
      [files[i + 1], files[i]] = [files[i], files[i + 1]];
    changed();
  });

  drop.addEventListener('click', () => input.click());
  drop.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      input.click();
    }
  });
  input.addEventListener('change', () => {
    if (input.files) addFiles(input.files);
    input.value = '';
  });
  (['dragover', 'dragenter'] as const).forEach((ev) =>
    drop.addEventListener(ev, (e) => {
      e.preventDefault();
      drop.classList.add('over');
    })
  );
  (['dragleave', 'drop'] as const).forEach((ev) =>
    drop.addEventListener(ev, (e) => {
      e.preventDefault();
      drop.classList.remove('over');
    })
  );
  drop.addEventListener('drop', (e) => {
    const dt = (e as DragEvent).dataTransfer;
    if (dt?.files?.length) addFiles(dt.files);
  });
  window.addEventListener('paste', (e) => {
    const cd = (e as ClipboardEvent).clipboardData;
    if (cd?.files?.length) addFiles(cd.files);
  });

  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true;
    const label = runBtn.textContent;
    runBtn.textContent = 'Working…';
    ui.clearResult();
    try {
      await opts.run(files, ui);
    } catch (err) {
      console.error(err);
      toast('Something went wrong — is the file a valid PDF?');
    } finally {
      runBtn.disabled = files.length === 0;
      runBtn.textContent = label || 'Run';
    }
  });

  clearBtn.addEventListener('click', () => {
    files = [];
    changed();
  });

  render();
}
