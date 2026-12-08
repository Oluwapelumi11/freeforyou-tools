---
layout: ../../layouts/GuideLayout.astro
title: "The hidden metadata in your documents (and what it reveals)"
description: "Every file you send carries invisible data: your name, software, edit history, even GPS location in photos. Here's what leaks, who it has embarrassed, and how to strip it."
dek: "The document shows what you wrote. The metadata shows who you are, what you edited, and sometimes where you stood."
datePublished: 2026-12-08
readingTime: "6 min read"
category: Privacy
---

When you send a file, you send more than the content you can see. Buried inside almost every document and photo is metadata — data *about* the file — that you never typed and probably never checked. Usually it's harmless. Occasionally it's a lawsuit, a leaked source, or a very awkward conversation. Here's what's actually in there and how to control it.

## What metadata is

Metadata is the information a file stores about itself: when it was created, what made it, who owns it, and often a trail of what happened to it. Your software adds most of it automatically, silently, every time you save. You don't see it when you open the file normally — but it travels with the file wherever it goes, and anyone who knows where to look can read it.

## What's hiding in each kind of file

**PDFs** typically carry:
- Author name (pulled from your computer or software account)
- The application that created it and your operating system
- Creation and modification timestamps
- Title, subject, and keywords fields
- Sometimes the full path of the original file — which can reveal usernames, folder structures, and project code-names

**Word and Office documents** can carry all of the above plus:
- **Tracked changes and comments** you thought you'd removed
- **Revision history** and the names of everyone who edited it
- Earlier text that was deleted but still recoverable
- Total editing time and how many times it was saved

**Photos (JPG especially)** carry EXIF data:
- Camera make, model, and settings
- Exact date and time the photo was taken
- **GPS coordinates** — the precise location, if location services were on

That last one is the one that catches people out.

## When metadata actually bites

This isn't hypothetical. Metadata has repeatedly caused real harm:

- **Author and tracking fields have exposed sources.** Organisations have published PDFs and Word files whose metadata named the confidential author, or whose tracked changes revealed what was cut and who objected — undercutting the document's own message.
- **Photo GPS has located people who wanted to stay hidden.** Images posted online have given away home addresses and secret locations through embedded coordinates.
- **File paths have leaked internal structure.** A document's metadata showing `C:\Users\jsmith\Clients\ProjectFalcon\...` tells a recipient your name, your other clients, and an unannounced project — from a file that looked perfectly clean on screen.
- **Timestamps have contradicted claims.** "I finished this last week" is hard to maintain when the metadata says the file was created an hour before you sent it.

For anyone handling confidential work, this is a direct extension of the privacy habits in [keeping client documents confidential](/guides/keep-client-documents-confidential/).

## Redaction is not the same as deletion

A critical companion point: covering text with a black box in a PDF does **not** remove it. The text often still sits underneath the box, fully selectable and copyable — people have embarrassingly "redacted" documents that anyone could un-redact by selecting the text. True redaction removes the underlying content, not just hides it. We cover this in [PDF security explained](/guides/pdf-security-explained/); the same lesson applies to metadata — hiding isn't removing.

## How to strip metadata before sending

The fix is simple once you know to do it. Before sending anything sensitive:

1. **Check what's there.** Most PDF and Office apps have a "document properties" or "inspect document" view. Office's "Inspect Document" / "Check for Issues" feature finds hidden data, comments, and tracked changes in one pass.
2. **Remove it.** Office can strip hidden data on export. For PDFs, a metadata-removal tool clears author, software, and timestamp fields. For photos, an EXIF remover strips location and camera data.
3. **Flatten where appropriate.** Flattening a PDF (merging layers, form fields, and annotations into the page) removes a lot of residual structured data along with it.
4. **Export a clean copy, don't just edit the original.** Save a fresh "for sending" version so your working file keeps the history you might still want.

A good default: treat *every* file you send to someone outside your organisation as something to clean first. It takes seconds and removes a whole category of accidental disclosure.

## The balance

Metadata isn't evil — it's genuinely useful. Author and date fields help you organise archives; EXIF helps you sort photos; tracked changes are the point of collaboration. The goal isn't to destroy all of it, it's to control what leaves your hands. Keep the metadata on your working copies; strip it from the copies you send.

And remember the earlier warning: if you digitally signed a document, stripping its metadata afterwards can invalidate the signature. Clean first, sign last. (See [digital vs electronic signatures](/guides/digital-vs-electronic-signatures/).)

You can view and remove metadata from PDFs, strip EXIF from photos, and flatten documents entirely in your browser — nothing is uploaded, so the file (and everything hidden in it) never leaves your device. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). It's the kind of ten-second check that's invisible when you remember and expensive when you don't.
