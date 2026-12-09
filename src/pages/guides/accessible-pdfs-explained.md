---
layout: ../../layouts/GuideLayout.astro
title: "Accessible PDFs explained: what makes a document usable for everyone"
description: "A PDF that looks fine to you can be unreadable to someone using a screen reader. Here's what makes a document accessible, why it increasingly matters legally, and how to get there."
dek: "A screen reader can't see your layout — it can only read the structure underneath. Most PDFs don't have one."
datePublished: 2026-12-09
readingTime: "6 min read"
category: Accessibility
---

Open a PDF, and you see headings, columns, a logo, a table. Someone using a screen reader doesn't — their software reads the *structure* beneath the page, and in most PDFs that structure is missing or scrambled. The result is a document that's perfectly clear to sighted readers and nearly useless to blind and low-vision users. Making it accessible isn't hard once you know what the software needs, and it increasingly isn't optional either.

## Why a normal PDF fails a screen reader

A screen reader turns a document into speech or braille, one element at a time, in order. To do that it needs to know *what each thing is*: this is a heading, this is a paragraph, this is a list, this is a table with these rows and columns, this image means this. That information lives in the PDF's **tags** — an invisible structural layer.

The problem: most PDFs have no tags, or bad ones. A PDF exported carelessly is often just positioned text and pictures with no sense of what's a heading or what reading order makes sense. A screen reader then either reads nothing useful, reads everything in the wrong order (jumping between columns, reading a sidebar mid-sentence), or skips content entirely. And a **scanned** PDF is the worst case — it's a photo of a page, so there's no text to read at all without [OCR](/guides/what-is-ocr/) first.

## What makes a PDF accessible

An accessible ("tagged") PDF carries the structure a screen reader needs:

- **Proper tags** marking headings, paragraphs, lists, and tables, so the document can be navigated by structure (jump heading to heading) rather than read as one undifferentiated blob.
- **A correct reading order** — the sequence content is read in, which must match the logical flow, not the physical position on the page.
- **Alt text for images** — a short text description of what each meaningful image conveys (decorative images get marked as such so they're skipped).
- **Real text, not pictures of text** — so it can be read, searched, and resized. Scanned documents need OCR to add a true text layer.
- **Table structure** — header rows and cells defined so a screen reader can say "row 3, Price column: £40" instead of reading loose numbers.
- **A document language** set, so the reader uses the right pronunciation.
- **Sufficient colour contrast** and meaning never conveyed by colour alone, for low-vision users.

## Why this increasingly matters

Accessibility used to be treated as a nice-to-have. It's now frequently a legal requirement. Public-sector bodies in many countries must meet accessibility standards for their documents; the European Accessibility Act extends obligations to a wide range of private businesses; and accessibility lawsuits over inaccessible digital content have become common. The governing standards are **WCAG** (the Web Content Accessibility Guidelines) and **PDF/UA** (the PDF "Universal Accessibility" standard) — if a client or regulator asks for "WCAG-compliant" or "Section 508" or "PDF/UA" documents, this is what they mean.

Beyond compliance, it's simply good practice: accessible documents are also easier for *everyone* to use — searchable, resizable, navigable, and better handled by future software.

## How to make a document accessible

Accessibility is far easier to build in than to bolt on. The order of operations that saves the most work:

1. **Start in the source.** Use real heading styles (not just big bold text), built-in list and table tools, and add alt text to images in Word, your design app, or wherever you author — *before* exporting to PDF. Most of the structure then carries into the PDF automatically.
2. **Export with tagging on.** "Export as tagged PDF" or "Create accessible PDF" is a checkbox in most tools; make sure it's ticked.
3. **OCR any scans** so there's real text to read, then check the recognised text (see [what OCR is](/guides/what-is-ocr/)).
4. **Check and fix tags** in a PDF tool with an accessibility checker — verify reading order, confirm every meaningful image has alt text, and set the document language.
5. **Test with a screen reader** if you can, even briefly — it reveals ordering problems nothing else does.

Retrofitting accessibility onto a finished, untagged PDF is possible but tedious, which is why building it into the source is the real win.

## A realistic standard

You don't have to make every casual document perfectly compliant. But any document that's **published, sent to clients, or used by the public** deserves at least the basics: real text (not a scan), proper headings, alt text on images that carry meaning, and a sensible reading order. That covers the large majority of real-world needs and the large majority of the people who'd otherwise be shut out.

You can OCR scans into real text, check and repair document structure, add a text layer, and verify a PDF in your browser — nothing uploaded, so even confidential documents stay on your device. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). Accessibility isn't a separate, specialist task so much as a habit: write with structure, export with tags, and check before you send.
