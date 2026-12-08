---
layout: ../../layouts/GuideLayout.astro
title: "Your PDF is too big to email: what's actually bloating it"
description: "Email bounced because the attachment is too large? Here's what makes a PDF huge, which fix to reach for first, and how to get under the limit without wrecking quality."
dek: "It's almost always the images. Here's how to find the real cause and fix it in the right order."
datePublished: 2026-12-08
readingTime: "5 min read"
category: Formats
---

You attach a PDF, hit send, and it bounces: "message exceeds the maximum size." Or the upload form rejects it, or it simply refuses to go through. Almost every email provider caps attachments somewhere around 20–25MB, and a surprising number of everyday PDFs sail past that. The good news: PDF bloat has a short list of causes, and fixing it in the right order gets you under the limit fast — usually without visibly hurting quality.

## First, know the limits you're fighting

- **Gmail, Outlook, most providers:** around 25MB per message (and the recipient's limit matters too — the smaller of the two wins).
- **Many upload forms and portals:** often 10MB or less.
- **A comfortable target:** aim for **under 10MB** and you'll clear almost everything.

If you're well over, you need a real reduction, not a nudge. If you're just over, a light pass is usually enough.

## What's actually making it big

PDFs bloat for a few specific reasons, roughly in order of how often they're the culprit:

**1. Images — by far the most common cause.** A PDF built from phone photos or high-resolution scans carries full camera-resolution images that are vastly larger than the page needs. A single scanned page can be several megabytes. This is 90% of oversized PDFs.

**2. Scanned pages stored as images.** A scan is a *photo of a page*, not text — and photos are heavy. A ten-page scanned contract can dwarf a hundred-page text document.

**3. Embedded fonts.** Necessary for consistent display (see [print-ready PDFs](/guides/print-ready-pdfs-explained/)), but multiple full font families add up, especially with non-Latin scripts.

**4. Everything invisible.** Old revision data, unused form fields, annotations, thumbnails, and [metadata](/guides/hidden-metadata-in-your-documents/) all add weight you can't see on the page.

## Fix it in this order

Try these from least to most destructive — stop as soon as you're under the limit.

**1. Compress the PDF.** This targets the usual suspect — images — by reducing their resolution to what the page actually needs. A compression tool with a "web" or "email" setting often cuts a photo-heavy PDF by 70–90% with no visible difference on screen. This alone solves most cases. (How this works under the hood: [how PDF compression works](/guides/how-pdf-compression-works/).)

**2. Check whether you even need the whole file.** If you only need to send pages 3–5 of a 40-page report, split out just those pages. Sending less is the cheapest compression of all.

**3. Flatten and clean.** Flattening forms and annotations, and stripping metadata and unused data, removes invisible bulk. Modest savings, but free, and it tidies the file.

**4. Downsample images deliberately.** If compression's presets aren't enough, a tool that lets you set a target DPI (150 DPI is plenty for on-screen reading; 300 for printing) gives you direct control over the biggest lever.

**5. Re-OCR a scan as a smaller searchable PDF.** For scanned documents, re-processing with OCR can produce a leaner searchable file than the raw scan — and you gain selectable text as a bonus. See [what OCR is](/guides/what-is-ocr/).

## Don't over-compress

Compression is a trade. Push it too hard and text goes fuzzy, images get blocky, and a document you need to look professional starts to look cheap. A few rules of thumb:

- For a document that will only be **read on screen**, you can compress aggressively.
- For anything that will be **printed**, keep images at 300 DPI — compress gently.
- For a **legal or official** document, prefer splitting or a light pass over heavy compression; don't degrade a contract to save a megabyte.

Always keep your original. Compression is lossy for images — you can't get the detail back by decompressing, so work from a copy.

## When the file just can't shrink enough

Some files legitimately can't get under an email limit without unacceptable quality loss — a large high-resolution scan, a detailed design, a long image-heavy report. For those, don't fight it:

- **Send a link instead of an attachment** via a file-sharing service (mind the privacy of what you're uploading — see [are online tools safe](/guides/are-online-pdf-tools-safe/)).
- **Split it into parts** and send across a couple of messages.
- **Zip it** — though for an already-compressed PDF this helps little; PDFs are mostly pre-compressed already.

## The quick version

Nine times out of ten: run it through a compressor with an email/web preset, and you're done. If that's not enough, send fewer pages, then clean out the invisible bulk, then downsample images by hand. Keep the original, and don't crush a document that needs to look sharp.

You can compress, split, flatten, and strip metadata from a PDF entirely in your browser — the file never uploads, so even a confidential document gets smaller without leaving your device. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/).
