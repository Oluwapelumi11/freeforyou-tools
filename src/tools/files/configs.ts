export interface FileFaq {
  q: string;
  a: string;
}

export interface FileToolConfig {
  kind: 'merge' | 'split' | 'rotate' | 'page-numbers' | 'jpg-to-pdf' | 'pdf-to-jpg';
  accept: string; // the <input accept> attribute
  acceptKind: 'pdf' | 'image';
  multiple: boolean;
  actionLabel: string;
  hint: string;
  h1: string;
  intro: string;
  seoTitle: string;
  seoDesc: string;
  appName: string;
  url: string;
  seoLead: string;
  howTo: string[];
  faqs: FileFaq[];
}

const privacyFaq: FileFaq = {
  q: 'Are my files uploaded to a server?',
  a: 'No. Everything is processed entirely in your browser — your file never leaves your device, which also makes it fast.',
};

const PDF = 'application/pdf';
const IMG = 'image/png,image/jpeg';

export const FILE_CONFIGS: Record<FileToolConfig['kind'], FileToolConfig> = {
  merge: {
    kind: 'merge',
    accept: PDF,
    acceptKind: 'pdf',
    multiple: true,
    actionLabel: 'Merge PDFs',
    hint: 'Add two or more PDF files, then reorder them',
    h1: 'Merge PDF',
    intro:
      'Combine several PDFs into one file, in the order you choose — free, in your browser, with nothing uploaded.',
    seoTitle: 'Merge PDF — Combine PDF Files Free Online',
    seoDesc:
      'Merge multiple PDF files into one, free and in your browser. Reorder files, no sign-up, no watermark, and your files never leave your device.',
    appName: 'Merge PDF',
    url: 'https://freeforyou.tools/pdf/merge-pdf',
    seoLead:
      'Combine two or more PDFs into a single document. Add your files, order them, and download one merged PDF. Everything happens in your browser, so your documents stay private.',
    howTo: [
      'Add two or more PDF files (drag and drop, or browse).',
      'Use the up/down arrows to set the order.',
      'Press Merge PDFs and your combined file downloads.',
    ],
    faqs: [
      {
        q: 'Is there a limit on how many PDFs I can merge?',
        a: 'No hard limit. Because it runs in your browser, very large jobs depend on your device memory, but typical documents merge instantly.',
      },
      {
        q: 'Can I choose the order of the files?',
        a: 'Yes. Reorder files with the up and down arrows before merging; the merged PDF follows that order.',
      },
      privacyFaq,
    ],
  },

  split: {
    kind: 'split',
    accept: PDF,
    acceptKind: 'pdf',
    multiple: false,
    actionLabel: 'Split PDF',
    hint: 'Add one PDF file',
    h1: 'Split PDF',
    intro:
      'Split a PDF into separate files — by page ranges, in fixed chunks, or one file per page. Free, in your browser.',
    seoTitle: 'Split PDF — Extract Pages from a PDF Free Online',
    seoDesc:
      'Split a PDF into separate files by page range, fixed chunks, or single pages. Free, in your browser, no sign-up, and your file never leaves your device.',
    appName: 'Split PDF',
    url: 'https://freeforyou.tools/pdf/split-pdf',
    seoLead:
      'Break a PDF into smaller files. Choose specific page ranges, split every few pages, or separate every page — then download the results (as a ZIP when there is more than one). It all runs in your browser.',
    howTo: [
      'Add one PDF file.',
      'Choose how to split: by page ranges, every N pages, or each page separately.',
      'Press Split PDF to download the resulting files.',
    ],
    faqs: [
      {
        q: 'How do I enter page ranges?',
        a: 'Use a comma-separated list like "1-3, 5, 8-10". Each range becomes its own PDF.',
      },
      {
        q: 'What do I get back?',
        a: 'A single PDF if only one range matched, or a ZIP containing all the split files.',
      },
      privacyFaq,
    ],
  },

  rotate: {
    kind: 'rotate',
    accept: PDF,
    acceptKind: 'pdf',
    multiple: false,
    actionLabel: 'Rotate PDF',
    hint: 'Add one PDF file',
    h1: 'Rotate PDF',
    intro:
      'Rotate every page of a PDF by 90, 180, or 270 degrees and download the fixed file — free, in your browser.',
    seoTitle: 'Rotate PDF — Turn PDF Pages Free Online',
    seoDesc:
      'Rotate a PDF 90, 180 or 270 degrees and save it, free and in your browser. No sign-up, no watermark, and your file never leaves your device.',
    appName: 'Rotate PDF',
    url: 'https://freeforyou.tools/pdf/rotate-pdf',
    seoLead:
      'Fix a sideways or upside-down PDF. Add your file, pick a rotation, and download the corrected document. Nothing is uploaded.',
    howTo: [
      'Add one PDF file.',
      'Choose the rotation: 90° right, 180°, or 90° left.',
      'Press Rotate PDF and the corrected file downloads.',
    ],
    faqs: [
      {
        q: 'Does this rotate all pages or just one?',
        a: 'This rotates every page by the amount you choose. Per-page rotation is coming in the Organize PDF tool.',
      },
      privacyFaq,
    ],
  },

  'page-numbers': {
    kind: 'page-numbers',
    accept: PDF,
    acceptKind: 'pdf',
    multiple: false,
    actionLabel: 'Add page numbers',
    hint: 'Add one PDF file',
    h1: 'Add Page Numbers to PDF',
    intro:
      'Stamp page numbers onto a PDF in the position and style you choose — free, in your browser, nothing uploaded.',
    seoTitle: 'Add Page Numbers to PDF — Free Online',
    seoDesc:
      'Add page numbers to a PDF online, free. Choose the position, format and starting number, then download. No sign-up, and your file never leaves your browser.',
    appName: 'Add Page Numbers to PDF',
    url: 'https://freeforyou.tools/pdf/page-numbers',
    seoLead:
      'Number the pages of a PDF. Pick where the numbers go, the format, and the number to start from, then download the result. It all runs in your browser.',
    howTo: [
      'Add one PDF file.',
      'Choose the position, format, and starting number.',
      'Press Add page numbers and your numbered PDF downloads.',
    ],
    faqs: [
      {
        q: 'Can I start numbering from a specific number?',
        a: 'Yes. Set the starting number — useful when a document continues from another file.',
      },
      privacyFaq,
    ],
  },

  'jpg-to-pdf': {
    kind: 'jpg-to-pdf',
    accept: IMG,
    acceptKind: 'image',
    multiple: true,
    actionLabel: 'Create PDF',
    hint: 'Add JPG or PNG images, then reorder them',
    h1: 'JPG to PDF',
    intro:
      'Turn JPG and PNG images into a single PDF, in the order you choose — free, in your browser, nothing uploaded.',
    seoTitle: 'JPG to PDF — Convert Images to PDF Free Online',
    seoDesc:
      'Convert JPG and PNG images to a PDF, free and in your browser. Reorder images, fit to page, no sign-up, no watermark, nothing uploaded.',
    appName: 'JPG to PDF',
    url: 'https://freeforyou.tools/pdf/jpg-to-pdf',
    seoLead:
      'Combine photos and scans into one PDF. Add your JPG or PNG images, order them, and download a single PDF. Everything happens in your browser.',
    howTo: [
      'Add your JPG or PNG images (drag and drop, or browse).',
      'Reorder them with the up/down arrows.',
      'Choose the page fit, then press Create PDF.',
    ],
    faqs: [
      {
        q: 'Which image formats are supported?',
        a: 'JPG and PNG. Each image becomes one page in the PDF.',
      },
      {
        q: 'Can I fit each image to an A4 page?',
        a: 'Yes. Choose "Fit to A4" to center each image on a page, or "Match image size" to make each page the image size.',
      },
      privacyFaq,
    ],
  },

  'pdf-to-jpg': {
    kind: 'pdf-to-jpg',
    accept: PDF,
    acceptKind: 'pdf',
    multiple: false,
    actionLabel: 'Convert to JPG',
    hint: 'Add one PDF file',
    h1: 'PDF to JPG',
    intro:
      'Convert each page of a PDF into a JPG image — free, in your browser, with nothing uploaded.',
    seoTitle: 'PDF to JPG — Convert PDF Pages to Images Free Online',
    seoDesc:
      'Convert PDF pages to JPG images, free and in your browser. Download a single image or a ZIP. No sign-up, no watermark, and your file never leaves your device.',
    appName: 'PDF to JPG',
    url: 'https://freeforyou.tools/pdf/pdf-to-jpg',
    seoLead:
      'Turn a PDF into images. Each page is rendered to a JPG; download a single image or a ZIP of all pages. It all runs in your browser.',
    howTo: [
      'Add one PDF file.',
      'Choose the image quality.',
      'Press Convert to JPG to download the images.',
    ],
    faqs: [
      {
        q: 'What do I get back?',
        a: 'A single JPG if the PDF has one page, or a ZIP containing one JPG per page.',
      },
      privacyFaq,
    ],
  },
};
