// Config for the shared document engine. Invoice, quotation and receipt are
// the same tool with different labels and copy.

export interface DocFaq {
  q: string;
  a: string;
}

export interface DocConfig {
  kind: 'invoice' | 'quote' | 'receipt';
  heading: string; // big title on preview + PDF
  defaultNumber: string;
  storageKey: string;
  date1Label: string;
  date1Word: string;
  date2Label: string; // '' hides the second date field
  date2Word: string;
  billToLabel: string;
  grandTotalLabel: string;
  h1: string;
  intro: string;
  seoTitle: string;
  seoDesc: string;
  appName: string;
  url: string;
  seoLead: string;
  howTo: string[];
  faqs: DocFaq[];
}

const sharedFaqTail: DocFaq[] = [
  {
    q: 'Does my data get uploaded anywhere?',
    a: 'No. Everything is generated in your browser using JavaScript. Your logo, details and figures never leave your device.',
  },
  {
    q: 'Will my details be saved for next time?',
    a: 'Yes. Your document is saved in your browser automatically, and you can press Save template to keep it ready for your next visit.',
  },
];

export const CONFIGS: Record<DocConfig['kind'], DocConfig> = {
  invoice: {
    kind: 'invoice',
    heading: 'INVOICE',
    defaultNumber: 'INV-0001',
    storageKey: 'ffy-invoice-v1',
    date1Label: 'Issue date',
    date1Word: 'Issued',
    date2Label: 'Due date',
    date2Word: 'Due',
    billToLabel: 'Bill to',
    grandTotalLabel: 'Total',
    h1: 'Free Invoice Generator',
    intro:
      'Fill in the details and your invoice updates live. Download a clean PDF — free, no sign-up, and your data never leaves your browser.',
    seoTitle: 'Free Invoice Generator — Create & Download Invoices as PDF',
    seoDesc:
      'Create professional invoices free in your browser. Add your logo, pick any currency, set tax, discount and shipping, then download a clean PDF. No sign-up, no watermark — your data never leaves your device.',
    appName: 'Free Invoice Generator',
    url: 'https://freeforyou.tools/pdf/invoice-generator',
    seoLead:
      'This free invoice generator lets freelancers and small businesses create a professional invoice in under a minute. Add your business and client details, list what you are charging for, and apply tax, a discount or shipping — the totals recalculate instantly. When it looks right, download it as a clean A4 PDF to print or email.',
    howTo: [
      "Enter your business details and your client's details.",
      'Add a line item for each product or service, with quantity and rate.',
      'Set the currency, plus any tax, discount or shipping.',
      'Press Download PDF — done. Nothing is uploaded.',
    ],
    faqs: [
      {
        q: 'Is this invoice generator really free?',
        a: 'Yes. Every feature is free with no sign-up, no account, and no watermark on your PDF.',
      },
      {
        q: 'Can I add my logo and choose my currency?',
        a: 'Yes. Upload a PNG or JPG logo, choose from 15 currencies, and set tax, discount and shipping. Totals update live as you type.',
      },
      ...sharedFaqTail,
    ],
  },

  quote: {
    kind: 'quote',
    heading: 'QUOTATION',
    defaultNumber: 'QT-0001',
    storageKey: 'ffy-quote-v1',
    date1Label: 'Quote date',
    date1Word: 'Dated',
    date2Label: 'Valid until',
    date2Word: 'Valid until',
    billToLabel: 'Quote for',
    grandTotalLabel: 'Total',
    h1: 'Free Quotation Generator',
    intro:
      'Build a professional price quote in your browser and download it as a PDF — free, no sign-up, and your data never leaves your device.',
    seoTitle: 'Free Quotation Generator — Create & Download Quotes as PDF',
    seoDesc:
      'Create professional price quotations free in your browser. Add your logo, list items, set a valid-until date, tax and discount, then download a clean PDF. No sign-up, no watermark.',
    appName: 'Free Quotation Generator',
    url: 'https://freeforyou.tools/pdf/quotation-generator',
    seoLead:
      'This free quotation generator helps freelancers and small businesses send a professional price quote fast. Enter your details and the client, list the work with quantities and rates, set a valid-until date, and download a clean PDF to email.',
    howTo: [
      "Enter your business details and the client's details.",
      'Add a line item for each product or service you are quoting.',
      'Set the currency, the valid-until date, and any tax or discount.',
      'Press Download PDF — done. Nothing is uploaded.',
    ],
    faqs: [
      {
        q: 'Is this quotation generator free?',
        a: 'Yes. Every feature is free with no sign-up, no account, and no watermark on your PDF.',
      },
      {
        q: 'Can I convert a quote into an invoice later?',
        a: 'Yes — use the same details in our free invoice generator. Your entries are saved in your browser, so re-entering is quick.',
      },
      ...sharedFaqTail,
    ],
  },

  receipt: {
    kind: 'receipt',
    heading: 'RECEIPT',
    defaultNumber: 'RCT-0001',
    storageKey: 'ffy-receipt-v1',
    date1Label: 'Payment date',
    date1Word: 'Paid',
    date2Label: '',
    date2Word: '',
    billToLabel: 'Received from',
    grandTotalLabel: 'Amount paid',
    h1: 'Free Receipt Generator',
    intro:
      'Create a payment receipt in your browser and download it as a PDF — free, no sign-up, and your data never leaves your device.',
    seoTitle: 'Free Receipt Generator — Create & Download Receipts as PDF',
    seoDesc:
      'Create professional payment receipts free in your browser. Add your logo, list what was paid for, and download a clean PDF. No sign-up, no watermark — your data never leaves your device.',
    appName: 'Free Receipt Generator',
    url: 'https://freeforyou.tools/pdf/receipt-generator',
    seoLead:
      'This free receipt generator lets businesses and individuals issue a clean payment receipt in seconds. Enter who paid and what for, set the amount and payment date, and download a PDF to print or email.',
    howTo: [
      'Enter your business details and who the payment was received from.',
      'List what was paid for, with quantities and amounts.',
      'Set the currency and the payment date, plus any tax.',
      'Press Download PDF — done. Nothing is uploaded.',
    ],
    faqs: [
      {
        q: 'Is this receipt generator free?',
        a: 'Yes. Every feature is free with no sign-up, no account, and no watermark on your PDF.',
      },
      {
        q: 'Can I record the payment method?',
        a: 'Yes — add it in the Notes or Payment terms field (for example "Paid by bank transfer"). It appears on the receipt.',
      },
      ...sharedFaqTail,
    ],
  },
};
