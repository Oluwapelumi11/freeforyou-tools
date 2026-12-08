---
layout: ../../layouts/GuideLayout.astro
title: "What is OCR, and when do you actually need it?"
description: "OCR turns a picture of text into real, selectable words. Here's how it works, when you need it, why it's never perfect, and how to get the best results from a scan."
dek: "A scanned page looks like text but behaves like a photo. OCR is what bridges the gap — imperfectly."
datePublished: 2026-12-08
readingTime: "5 min read"
category: Formats
---

You scan a contract, open the PDF, and try to copy a paragraph — nothing selects. You search for a word you know is on the page — no results. The document *looks* like text, but your computer sees a photograph of a page. OCR is the technology that bridges that gap, and understanding it saves a lot of frustration.

## The difference between "real" text and a picture of text

There are two completely different things that both look like a document on screen:

- **Real (digital) text.** The file stores actual characters — the letter "e" is stored as the letter "e". You can select it, copy it, search it, and edit it. A PDF exported from Word is like this.
- **An image of text.** The file stores a picture — a grid of coloured dots that happen to form the shape of letters. Your computer has no idea there are words in it. A scan, a photo of a page, or a screenshot is like this.

Everything frustrating about scanned documents — can't copy, can't search, can't edit — comes down to the file being the second kind. **OCR (Optical Character Recognition) converts the first into the second**: it looks at the picture, recognises the letter-shapes, and produces real, machine-readable text.

## When you need OCR

You need OCR whenever you want to *do something with the words* in an image-based document:

- **Search** a scanned contract, report, or book for a term.
- **Copy** text out of a scan to quote or reuse it.
- **Edit** a document you only have as a scan (OCR first, then convert to an editable format — see [PDF or Word](/guides/pdf-vs-word-documents/)).
- **Make a document accessible** to screen readers, which can only read real text, not pictures.
- **Shrink a file** — a searchable text layer is tiny compared to the image, and lets tools handle the document far more efficiently.

You *don't* need OCR if you only need to read or print the scan, or if the PDF already has selectable text (try selecting a word — if it highlights, you're done).

## Why OCR is never quite perfect

OCR is pattern recognition, and it makes mistakes. The classic ones:

- **Lookalike characters:** the number 0 vs the letter O, 1 vs l vs I, rn read as m.
- **Poor scans:** blur, skew, shadows, low contrast, and coffee stains all degrade accuracy.
- **Unusual fonts, handwriting, and stylised text:** handwriting in particular is still unreliable.
- **Complex layouts:** multi-column pages, tables, and text wrapped around images can come out in the wrong reading order.

Modern OCR is remarkably good on a clean scan of ordinary printed text — often well above 99% accurate — but "99% accurate" still means a few errors per page. **Always proofread OCR output** before relying on it, especially for numbers, names, and anything legal or financial where a single wrong digit matters.

## How to get the best results

The quality of the scan matters far more than the software. To get clean OCR:

1. **Scan at a decent resolution** — 300 DPI is the sweet spot for printed text. Higher is slower with little gain; lower loses letter detail.
2. **Get it straight and flat.** Skewed or curled pages throw OCR off. Many tools auto-straighten ("deskew") — use it.
3. **Maximise contrast.** Black text on a white background reads best. Scanning in greyscale or black-and-white often beats colour for pure text.
4. **Keep it clean.** Crop out edges, remove speckles, and avoid shadows from phone photos — a flatbed scanner or a good document-scanner app beats a hasty snapshot.
5. **Tell it the language.** OCR uses a language model to resolve ambiguous shapes; setting the right language improves accuracy, especially for accented characters.

## What you get out

Good OCR produces a **searchable PDF**: the original page image stays exactly as it looked, with an invisible layer of real text sitting behind it. You see the familiar scan; your computer sees searchable, selectable words. This is the ideal result for archives — it looks identical but behaves like a proper document. For long-term storage, pairing OCR with the archival format is worth it; see [PDF vs PDF/A](/guides/pdf-vs-pdfa/).

If instead you want the text *out* of the document — to paste into an email or rebuild it in Word — OCR can export plain text or a Word file, but expect to fix the formatting, since the layout is reconstructed rather than preserved.

## A privacy note

Your scanned documents are often the most sensitive things you own — contracts, IDs, medical and financial records. Many OCR services upload your file to their servers to process it. If the document is confidential, that upload is the risk, not the OCR itself. A browser-based tool that runs OCR on your own device keeps the file from ever leaving it; see [what "runs in your browser" means](/guides/browser-based-tools-explained/) and our [confidentiality guide for freelancers](/guides/keep-client-documents-confidential/).

You can OCR a scan, make it searchable, and convert it — in your browser, with nothing uploaded — using the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). Whatever tool you use, remember the two rules: a good scan beats clever software, and always proofread the result.
