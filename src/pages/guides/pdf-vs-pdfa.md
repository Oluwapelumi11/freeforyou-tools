---
layout: ../../layouts/GuideLayout.astro
title: "PDF vs PDF/A: the difference, and when to use each"
description: "PDF/A is a special flavour of PDF built for long-term archiving. Here's what makes it different, why institutions require it, and when a normal PDF is fine."
dek: "PDF/A is the version of PDF built to still open correctly in 50 years. Here's when you actually need it."
datePublished: 2026-12-06
readingTime: "6 min read"
category: Formats
---

If you've ever been asked to submit a document "as a PDF/A," you may have wondered whether that's just a PDF with a fancy suffix. It isn't. PDF/A is a stricter, self-contained version of PDF designed for one job: making sure a document still opens and looks correct decades from now. This guide explains the difference in plain terms.

## What a normal PDF is

A standard PDF is a flexible container. It can hold text, images, vector graphics, forms, JavaScript, audio, video, encryption, and links to external resources. That flexibility is why PDF became universal — but it's also why a PDF can break over time. If a PDF relies on a font that isn't embedded, or links to content on a server that later disappears, it may render differently — or not at all — in the future.

## What PDF/A adds

PDF/A ("A" for archive) is an ISO standard that takes PDF and **removes the parts that threaten long-term reliability**, while **requiring the parts that guarantee it**. In practice:

- **Fonts must be embedded.** The document carries its own fonts, so it never depends on what's installed on the reader's machine.
- **No external dependencies.** Everything needed to display the file is inside the file. No links to external content for rendering.
- **No encryption.** An archived document must be openable without a password or key that could be lost.
- **No JavaScript or executable content.** Nothing that could behave unpredictably or pose a security risk years later.
- **Colour is defined precisely.** Colour profiles are embedded so the document looks the same on any device.
- **Metadata is standardised** so archiving systems can index and manage the file.

The result is a document that is **self-contained and stable**: open it in 2030 or 2050 and it should look exactly as it does today.

## The PDF/A "conformance levels"

You may see labels like PDF/A-1b, PDF/A-2b, or PDF/A-2u. Two things vary:

- **The version number (1, 2, 3)** reflects which generation of the standard it's based on. PDF/A-2 and -3 allow more modern features (like JPEG2000 compression and embedded files) than PDF/A-1.
- **The letter (b, a, u)** reflects how strict it is. **"b" (basic)** guarantees visual reproduction. **"a" (accessible)** additionally requires a tagged structure for screen readers and reliable text extraction. **"u"** sits in between, requiring that all text maps to Unicode.

For most submissions, **PDF/A-2b** is a safe, widely accepted choice unless you're told otherwise.

## When you actually need PDF/A

You need PDF/A when a document must remain readable and unaltered for the long term, or when an institution requires it:

- **Legal and court filings** in jurisdictions that mandate it.
- **Government and tax submissions.**
- **Academic theses and dissertations** deposited in university repositories.
- **Records retention** — contracts, invoices, HR files, and compliance documents that must survive for years.
- **Any time someone explicitly asks for PDF/A.**

## When a normal PDF is fine

For everyday use, a standard PDF is the right choice. Don't convert to PDF/A for:

- A document you'll send, read, and discard.
- A file that **needs** features PDF/A forbids — like a fillable form you want to stay interactive, or an encrypted document.
- A draft you'll keep editing.

Converting to PDF/A is about freezing a final version for the archive, not about everyday sharing.

## How to create a PDF/A

You generally make a PDF/A by **converting an existing PDF**: the tool embeds fonts, flattens disallowed features, adds the required metadata and colour profile, and validates the result against the standard. You can do this with a [PDF/A conversion tool](https://pdf.freeforyou.tools/) in the browser — the file is processed on your device, which is ideal, since archived documents are often exactly the sensitive records you don't want to upload.

A few practical tips:

- **Check the text is still selectable** after conversion. If your source was a scan, you may need OCR first so the archived file contains real, searchable text.
- **Validate the output.** A good converter tells you which conformance level it produced.
- **Keep your editable original** somewhere separate. PDF/A is the frozen copy, not your working file.

## In one sentence

A PDF is a flexible document for sharing; a PDF/A is a locked-down, self-contained version built to stay readable forever — use the first for everyday work and the second when a document has to last.

Curious how file size fits into all this? See [how PDF compression works](/guides/how-pdf-compression-works/), and if you're archiving scanned paperwork, [PDF security explained](/guides/pdf-security-explained/) covers how to redact sensitive details first.
