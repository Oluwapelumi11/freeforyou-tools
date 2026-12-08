---
layout: ../../layouts/GuideLayout.astro
title: "Print-ready PDFs explained: bleed, CMYK, and why your colours shift"
description: "Why the file that looks perfect on screen comes back from the printer with white edges and dull colours — and what 'print-ready' actually requires."
dek: "Screens glow; paper doesn't. The gap between the two is where most printing mistakes live."
datePublished: 2026-12-08
readingTime: "6 min read"
category: Formats
---

You design something that looks crisp and vivid on your screen, send the PDF to a printer, and get back a product with thin white slivers along the edges and colours that look faded or just *wrong*. Nothing went wrong with your file — it simply wasn't prepared the way commercial printing needs. "Print-ready" is a specific checklist, and once you know it, the surprises stop.

## Why screen and print are different worlds

A screen makes colour with light: red, green, and blue pixels glowing (RGB). Paper makes colour by absorbing and reflecting light through ink: cyan, magenta, yellow, and black (CMYK). These are fundamentally different systems, and they can't reproduce exactly the same range of colours.

The practical consequence: **bright, saturated colours on screen — especially vivid blues, greens, and oranges — often can't be mixed from CMYK ink**, so the printer's software maps them to the nearest printable colour. That's why your electric blue comes back muted. It's not a mistake; it's physics. Designing or exporting in CMYK from the start lets you *see* the real printable colours before you commit, instead of being surprised.

## Bleed: why those white edges appear

Printing presses don't print a single sheet at your exact final size. They print on larger paper and **cut it down** afterwards — and cutting is never perfectly precise, often off by a millimetre or two. If your background colour or image stops exactly at the edge of the page, any tiny misalignment in the cut leaves a sliver of unprinted white paper showing.

**Bleed** solves this. You extend any colour or image that's meant to reach the edge *past* the edge — typically by 3mm (about 0.125 inch) on every side. Then when the cut lands slightly off, it's still cutting through your colour, and there's no white edge. The print industry assumes bleed on anything with edge-to-edge design; a file without it is a common reason a printer bounces a job back.

Alongside bleed you'll hear about the **safe zone** (or margin): keep important text and logos a few millimetres *inside* the trim line, so the same cutting wobble never clips them.

## Resolution: 300 DPI, not 72

Screens look fine at 72 pixels per inch because they're backlit and viewed at a distance. Print needs roughly **300 DPI (dots per inch)** at final size to look sharp. An image that fills your screen beautifully can look blocky and soft on paper if it doesn't have enough actual pixels.

The trap: you can't *add* detail by increasing DPI in software — enlarging a small image just spreads the same pixels further apart and makes it blurrier. The resolution has to be there in the original. For logos and line art, the way around this entirely is **vector** artwork (SVG, EPS, or vector PDF), which is defined by maths rather than pixels and stays razor-sharp at any size. This is why printers ask for a vector logo rather than a web PNG (see [JPG, PNG, or WebP](/guides/jpg-png-webp-which-image-format/)).

## Fonts: embed them or lose them

If your PDF references a font the printer's system doesn't have, their software substitutes a different one — and your careful layout reflows, just as it does with an un-embedded [Word document](/guides/pdf-vs-word-documents/). A print-ready PDF **embeds its fonts**, packaging the actual letter-shapes inside the file so it prints identically anywhere. Most "export as PDF" functions embed fonts by default, but it's worth confirming, especially with unusual typefaces. The safest option for logos and headlines is to convert text to outlines (vector shapes), which removes font dependency entirely.

## PDF/X: the format printers actually ask for

There's a dedicated PDF standard for printing: **PDF/X**. Like [PDF/A for archiving](/guides/pdf-vs-pdfa/), it's a stricter subset of PDF that forces the file to be self-contained and unambiguous for a press — fonts embedded, colour spaces defined, no missing elements. If a printer asks for "PDF/X-1a" or "PDF/X-4," they're asking for this. Exporting to the specific PDF/X variant they request removes most of the back-and-forth.

## A print-ready checklist

Before you send a file to a commercial printer:

- [ ] **Colour** in CMYK (so you see true printable colours), not RGB
- [ ] **Bleed** of ~3mm on any edge-to-edge design
- [ ] **Safe margin** keeping text and logos inside the trim
- [ ] **300 DPI** images at final size — or vector art for logos
- [ ] **Fonts embedded** (or text converted to outlines)
- [ ] **Correct final dimensions** — the page size matches what you ordered
- [ ] Exported as **PDF/X** if the printer specified it

Ask your printer for their spec sheet first. Most publish exact bleed, colour, and format requirements, and matching them is far faster than guessing.

## When you don't need any of this

All of the above is for *commercial* printing — presses, cutting, large runs. For printing a document on your own office or home printer, none of it matters: print in RGB, no bleed needed, and a normal PDF is fine. Print-ready preparation is specifically about handing a file to someone else's machine that cuts and inks at scale.

You can convert documents to PDF, set page sizes, merge files into a single print job, and compress or combine images without uploading anything — every tool runs in your browser. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). For heavy press-specific colour and PDF/X conversion, professional prepress software is still the right tool — but for everything up to that point, the browser handles it.
