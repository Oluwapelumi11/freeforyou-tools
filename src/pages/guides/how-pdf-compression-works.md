---
layout: ../../layouts/GuideLayout.astro
title: "How PDF compression works: lossless vs lossy, explained"
description: "Why PDFs get huge, what compression actually does to them, and how to shrink a file for email without wrecking the quality of your images and text."
dek: "A clear look at what makes PDFs balloon in size — and how to shrink them without turning your images to mush."
datePublished: 2026-12-05
readingTime: "6 min read"
category: Formats
---

A 40MB PDF that won't attach to an email is one of the most common document headaches there is. Compression fixes it — but done carelessly, it can leave your images blurry and your text fuzzy. This guide explains what's actually taking up the space and how to shrink a PDF intelligently.

## Why PDFs get so big

A PDF's size is almost never about the text. Text is tiny. The weight comes from a handful of usual suspects:

- **High-resolution images.** A single photo from a modern phone can be several megabytes. Put ten in a PDF and you have a huge file.
- **Scanned pages.** A scan is really a photo of a page. Scan 20 pages at high resolution and the file balloons, even though it looks like plain text.
- **Embedded fonts.** Necessary for reliable display, but they add weight — especially multiple font families.
- **Unused or duplicated data.** Editing history, duplicated images, and leftover objects that no longer appear on any page.

Knowing the cause matters, because the right compression strategy depends on what's actually big.

## Lossless vs lossy compression

There are two broad approaches, and the difference is exactly what the names suggest.

**Lossless compression** reduces size without throwing any information away. It works by storing data more efficiently — removing duplication, cleaning up unused objects, and packing streams more tightly. When you decompress, you get back a perfect, identical file. The catch: the savings are modest, often 10–30%, because it can't discard anything.

**Lossy compression** achieves much bigger reductions by **permanently discarding detail your eye is unlikely to miss** — mainly in images. It lowers image resolution and re-encodes photos at a lower quality setting. This is how you turn a 40MB file into a 4MB one. The trade-off is that the discarded detail is gone for good; push it too far and images look soft or blocky.

| | Lossless | Lossy |
|---|---|---|
| **Quality** | Identical to original | Reduced (mostly in images) |
| **Typical savings** | Small–moderate | Large |
| **Reversible?** | Yes | No |
| **Best for** | Text-heavy files, archives | Image-heavy files, email |

## How a PDF compressor actually shrinks a file

A good compressor combines several techniques:

1. **Downsampling images** to a sensible resolution. A document meant for screen or email doesn't need 600 DPI photos; 150 DPI often looks fine.
2. **Re-encoding images** with efficient compression (for example, JPEG for photos) at a chosen quality level.
3. **Removing redundancy** — duplicate images stored once, unused objects deleted.
4. **Subsetting fonts** so only the characters actually used are embedded.

The art is in the balance: enough compression to hit your size target, not so much that the document looks degraded.

## Choosing the right amount

Match the setting to the destination:

- **Email attachment / general sharing:** moderate lossy compression. Aim for a few megabytes; screen-resolution images are fine.
- **Printing:** be conservative. Keep image resolution higher (print needs more detail than screens), or you'll see the loss on paper.
- **Archiving an important record:** prefer lossless, or a light touch. You don't want to permanently degrade a document you're keeping for years. (See [PDF vs PDF/A](/guides/pdf-vs-pdfa/) for archiving specifically.)

## Practical tips

- **Keep your original.** Because lossy compression is permanent, always compress a *copy*. If you over-compress, you can start again from the untouched file.
- **Compress once, at the end.** Repeatedly compressing an already-compressed file degrades it further each time for little extra saving.
- **If the file is a scan, consider OCR first** so the text stays searchable even after the images are compressed.
- **Check the result at 100% zoom** and, if it's for print, on paper — that's where quality loss shows up.

You can compress a PDF entirely in your browser with a [PDF compression tool](https://pdf.freeforyou.tools/) — the file never leaves your device, which matters when the document is private. If the bulk of your file is images, converting and managing them well also helps; our tools for [images to PDF](/pdf/jpg-to-pdf) and [PDF to images](/pdf/pdf-to-jpg) handle that locally too.

## The short version

Text is cheap; images are expensive. Lossless compression tidies without quality loss but saves little; lossy compression saves a lot by discarding image detail permanently. Compress a copy, match the strength to whether the file is for email, print, or the archive, and always eyeball the result before you send it.
