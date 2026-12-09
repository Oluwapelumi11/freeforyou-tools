---
layout: ../../layouts/GuideLayout.astro
title: "A4 vs Letter: why your document prints with the wrong margins"
description: "The US uses Letter; almost everyone else uses A4. Mix them up and you get clipped edges, odd margins, and reflowed pages. Here's the difference and how to avoid the mismatch."
dek: "They look like the same sheet of paper. They're not — and the half-inch difference is why your international document prints wrong."
datePublished: 2026-12-09
readingTime: "5 min read"
category: Formats
---

You send a document to a colleague abroad, they print it, and the margins are off — text crammed at the top, a blank strip at the bottom, or the last lines clipped. Nothing is corrupted. You almost certainly built it on one paper size and they printed it on another. The world runs on two standard sizes that look nearly identical and aren't quite, and the mismatch causes small, persistent headaches.

## The two standards

**US Letter** is 8.5 × 11 inches (216 × 279 mm). It's the default in the United States, Canada, and a few other countries.

**A4** is 210 × 297 mm (about 8.27 × 11.69 inches). It's the default essentially everywhere else — Europe, the UK, Asia, Africa, Australia, most of the world.

Compare them and the difference is subtle but real: **A4 is narrower and taller than Letter.** Letter is about 6 mm wider; A4 is about 18 mm taller. That's enough that a document laid out for one, printed on the other, shifts — content formatted to fill a Letter page has extra vertical room on A4 (a gap at the bottom) and is too wide (risking clipped side margins); the reverse crams an A4 layout onto shorter Letter paper and can push content off the bottom.

## The clever logic behind A4

A4 is part of the ISO 216 system, and it has an elegant property worth knowing: **every A size has the same proportions**, so each folds neatly into the next. Fold an A4 sheet in half and you get exactly A5; two A4 sheets make A3. The aspect ratio (1:√2) is preserved at every step, which is why scaling between A sizes never distorts and "2 pages per sheet" printing always fits perfectly. A0 is defined as one square metre, and every size halves from there: A1, A2, A3, A4, A5, and so on.

Letter sizes (Letter, Legal, Tabloid) don't share this property — they come from older imperial conventions — which is one reason the rest of the world standardised on the ISO system.

## Where the mismatch bites

- **Printing across borders.** The classic case: a Letter document printed on A4 (or vice versa) with shifted margins or clipped edges.
- **"Fit to page" rescaling.** Printer drivers often silently shrink or stretch to fit the loaded paper, subtly changing your careful margins and font sizes.
- **Forms and official documents.** Government and legal forms are size-specific; printing one on the wrong stock can misalign fields or invalidate it.
- **PDF page size locked in.** A PDF bakes in its page dimensions. If it was built as Letter, it stays Letter until deliberately converted — printing it on A4 relies on the driver's rescaling.

## How to avoid it

1. **Set the right size at the start.** In your word processor or design tool, choose the page size for your *audience*, not your machine's default. Sending to Europe? Use A4. US audience? Letter. This single setting prevents most problems.
2. **Know your defaults.** US software defaults to Letter; most other regions default to A4. If you collaborate internationally, check rather than assume.
3. **Standardise within a team.** Pick one size for shared templates so documents don't drift between the two.
4. **Convert deliberately when needed.** If you have a Letter PDF that must print cleanly on A4, resize or rescale it to A4 explicitly rather than trusting the printer to guess.
5. **Watch the print dialog.** Turn off "fit to page" / "shrink oversized pages" when you want true-size output, or leave it on knowingly when you just need it to fit.

## Which should *you* use?

- Audience in the **US or Canada** → Letter.
- Audience **anywhere else**, or international/mixed → A4.
- **Unsure** → A4 is the safer global default; it's the standard for the large majority of the world, and US printers handle it fine even if it's not their default tray.

The goal is simply to decide on purpose instead of letting your software's regional default decide for you.

You can set or change a PDF's page size, resize or rescale pages between A4 and Letter, and prepare a document for a specific paper size in your browser — nothing uploaded. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). For anything headed to a commercial printer, pair the right size with the rest of the [print-ready checklist](/guides/print-ready-pdfs-explained/).
