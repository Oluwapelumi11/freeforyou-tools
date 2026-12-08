---
layout: ../../layouts/GuideLayout.astro
title: "JPG, PNG, or WebP: which image format should you use?"
description: "A plain guide to the three image formats you actually meet — what each is good at, when to avoid it, and how to stop sending 8MB photos that should be 300KB."
dek: "One is for photos, one is for graphics, one is for the web. Pick wrong and you get blurry logos or inbox-clogging attachments."
datePublished: 2026-12-08
readingTime: "6 min read"
category: Formats
---

Three image formats cover almost everything you'll ever send or upload: JPG, PNG, and WebP. They look interchangeable — they're all "just images" — but each was designed for a different job, and using the wrong one is why logos come out fuzzy, screenshots get huge, and photos clog inboxes.

Here's what each is actually for, in plain terms.

## JPG — for photographs

JPG (also written JPEG) is built for photographs and any image full of smooth, subtle color transitions: skies, skin, landscapes, product shots. It achieves small file sizes using *lossy* compression — it throws away detail your eye is unlikely to miss. For a photo, that trade is almost invisible and the space saved is enormous. (For the full mechanics of lossy vs lossless, see [how compression works](/guides/how-pdf-compression-works/).)

**Use JPG for:** photos, realistic images, anything you'll email or post where a small file matters more than pixel-perfect edges.

**Avoid JPG for:** logos, text, screenshots, and line art. JPG's compression smears sharp edges into a grey halo (the "artifacts" you've seen around text in a bad image). It also can't do transparency — a JPG logo always sits on a solid rectangle.

**The one rule that matters:** never re-save a JPG repeatedly. Every save compresses again and permanently loses more detail. Edit from an original, export once.

## PNG — for graphics, text, and transparency

PNG is *lossless*: it preserves every pixel exactly. That makes it the right choice for anything with hard edges and flat color — logos, icons, screenshots, diagrams, charts — where JPG's smearing would be obvious and ugly. PNG also supports transparency, so a logo can sit cleanly on any background.

The cost is size. A photograph saved as PNG can be five to ten times larger than the same photo as JPG, with no visible benefit. PNG keeps detail that, in a photo, you were never going to notice.

**Use PNG for:** logos, icons, screenshots, graphics with text, and any image that needs a transparent background.

**Avoid PNG for:** photographs you're sending or posting — it's wasteful. And for a logo you'll print, a PNG may not be enough; print often wants a vector file (SVG, EPS, or PDF) that scales to any size without blurring. See [print-ready files explained](/guides/print-ready-pdfs-explained/).

## WebP — the modern all-rounder

WebP is Google's newer format, designed for the web. Its trick is doing both jobs: it offers lossy compression like JPG *and* lossless + transparency like PNG, usually at noticeably smaller file sizes than either. A WebP photo is often 25–35% smaller than the equivalent JPG at the same quality.

So why isn't it everywhere? Compatibility. Every browser supports WebP today, but some older software, email clients, and operating-system preview tools still don't open it smoothly, and some upload forms reject it. It's excellent *for websites*; it's a weaker choice for a file you're emailing to someone whose setup you don't control.

**Use WebP for:** images on a website you control, where smaller files mean faster pages.

**Avoid WebP for:** email attachments and files handed to someone who just needs to double-click and view. Convert to JPG or PNG for those.

## The quick decision

- **Photograph?** → JPG (or WebP for your own website).
- **Logo, icon, screenshot, or anything with text or transparency?** → PNG (or WebP on the web).
- **Image for a website you run and speed matters?** → WebP, with a JPG/PNG fallback if you support old clients.
- **Image going to a printer?** → ask for vector or high-resolution PNG/TIFF, not a web JPG.

## The size problem nobody checks

The most common real-world mistake isn't the format — it's sending a camera-resolution image for a job that needs a fraction of it. A modern phone photo can be 4,000 pixels wide and several megabytes. For a web page, a profile picture, or an email, a few hundred pixels and a few hundred kilobytes is plenty. Resizing the dimensions before you worry about format often does more than any format switch.

A good habit before sending or uploading any image:

1. **Resize** to the dimensions it will actually be displayed at.
2. **Pick the right format** using the rules above.
3. **Check the file size** — if a single photo is over a megabyte or two for ordinary use, it's bigger than it needs to be.

The same oversized-attachment problem hits PDFs too; if that's your issue, see [how to shrink a PDF for email](/guides/how-to-shrink-a-pdf-for-email/).

## Converting safely

Converting between formats is routine, but direction matters. Converting a PNG logo to JPG loses transparency and adds edge artifacts — a one-way downgrade for graphics. Converting a JPG to PNG won't *restore* the detail JPG already discarded; it just stores the already-degraded image in a larger file. Always keep your highest-quality original and export copies from it, rather than converting a converted file.

You can resize, compress, and convert between JPG, PNG, and WebP without installing software or uploading your pictures anywhere — the work happens in your browser, so the images never leave your device. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). If image privacy is a concern, [what "runs in your browser" means](/guides/browser-based-tools-explained/) explains why on-device processing matters.
