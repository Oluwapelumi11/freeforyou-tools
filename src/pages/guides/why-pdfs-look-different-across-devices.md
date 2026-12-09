---
layout: ../../layouts/GuideLayout.astro
title: "Why your PDF looks different on someone else's screen"
description: "PDFs are supposed to look identical everywhere — so why do fonts swap, layouts shift, and colours change? Here's what breaks the promise, and how to make a PDF that truly travels."
dek: "'Portable' is the P in PDF. These are the few things that still break it — and all of them are avoidable."
datePublished: 2026-12-09
readingTime: "5 min read"
category: Formats
---

The whole promise of PDF is in its name: a *Portable* Document Format that looks the same everywhere. Most of the time it delivers. But every so often you send a carefully laid-out document and the recipient sees swapped fonts, shifted text, or washed-out colours. The format didn't fail — one of a short list of specific things went wrong, and each is avoidable once you know it.

## 1. Fonts that weren't embedded

This is the big one. A PDF can either **embed** its fonts (package the actual letter-shapes inside the file) or merely *reference* them by name and assume the reader's device has them. If a font isn't embedded and the recipient doesn't have it installed, their PDF reader substitutes a different font — and substitution changes letter widths, so spacing shifts, lines rewrap, and your one-page layout spills onto two.

Most "export to PDF" tools embed fonts by default now, but not always, and not always *fully* (some embed only the characters used, which is fine until someone edits the file). The fix: confirm fonts are embedded when you export, and for logos or headline type, consider converting text to outlines (vector shapes) so there's no font to miss. This is the same mechanism that bites [Word documents](/guides/pdf-vs-word-documents/) and [print jobs](/guides/print-ready-pdfs-explained/).

## 2. Different PDF readers interpreting the file

Not all PDF viewers are equal. The full Adobe engine, your browser's built-in viewer, a phone's preview, and a dozen third-party apps each interpret the PDF spec slightly differently — especially for advanced features like transparency, layers, interactive form fields, and embedded multimedia. A simple text-and-image PDF renders identically everywhere; a complex one with fancy effects can look subtly different depending on who opens it.

The fix: keep documents you need to look *exactly* right as simple as the content allows, and test complex ones in more than one viewer before sending. For anything mission-critical, the archival subset [PDF/A](/guides/pdf-vs-pdfa/) exists precisely to remove the ambiguous features and guarantee consistent rendering for the long term.

## 3. Colour shifts (RGB vs CMYK)

If your document looks vivid on screen but dull or off when printed — or looks different between two screens — colour management is usually the reason. Screens display in RGB; printers work in CMYK, a smaller range. Bright screen colours that CMYK can't reproduce get mapped to the nearest printable shade. And two screens calibrated differently will show the same RGB values with different warmth and brightness. The full story is in [print-ready PDFs](/guides/print-ready-pdfs-explained/); the short version: don't be surprised when a screen-designed document prints a little muted.

## 4. Missing linked content

A PDF that links *out* to external resources — a web-hosted font, an image pulled from a URL, content loaded at open time — depends on those resources still being reachable. Embedded content travels with the file; linked content doesn't. If you built a document that references anything external, it can render incompletely on a device that can't reach it. The fix is simple: embed everything the document needs rather than linking to it.

## 5. The reader zoomed, rotated, or resized

Sometimes the document is perfect and the *view* is the difference. A reader opened at a different zoom, a page saved in the wrong rotation, or a viewer set to reflow or "fit width" can make the same file look different at a glance. This isn't a real layout change — scrolling or resetting the zoom shows the true page — but it's worth ruling out before assuming the file is broken. (Page rotation genuinely baked into the file *is* a real difference, and worth fixing before sending.)

## How to make a PDF that truly travels

A document that looks identical on every device, every time:

1. **Embed all fonts** on export — or outline the text.
2. **Keep it simple** — avoid exotic effects if exact rendering matters.
3. **Embed, don't link** images and resources.
4. **Set the right page rotation and size** before you save.
5. **For colour-critical or printed work**, design with the print colour space in mind.
6. **For archives**, export as PDF/A to strip the ambiguous features entirely.

Do those and the format keeps its promise: what you see is what everyone sees.

## A quick diagnosis

If a recipient reports a problem, this narrows it fast:

- **Text reflowed / spacing off** → fonts weren't embedded.
- **Effects or form fields look wrong** → a viewer interpreting advanced features differently; try another reader.
- **Colours dull or shifted** → RGB-to-print colour mapping.
- **Blank spots or missing images** → linked external content that didn't load.
- **Whole page sideways or tiny** → rotation or zoom, not a real layout change.

You can check and embed fonts, flatten layers and form fields, fix page rotation, convert to PDF/A, and strip risky external references — all in your browser, with nothing uploaded. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). The portability is built into the format; these few habits are all it takes to keep it.
