---
layout: ../../layouts/GuideLayout.astro
title: "Vector vs raster: why your logo looks blurry when you enlarge it"
description: "The reason a logo pixelates when scaled up, why printers ask for an SVG or EPS, and the simple rule for which kind of image file you need for any job."
dek: "One kind of image is made of pixels and breaks when you enlarge it. The other is made of maths and never does."
datePublished: 2026-12-08
readingTime: "5 min read"
category: Formats
---

You drop your logo into a banner, stretch it to fit, and it turns into a soft, blocky mess. Or a printer emails back: "can you send a vector version?" and you're not sure what you already have. Both situations come down to one distinction that quietly governs every image you use — raster versus vector. Learn it once and a whole class of frustration disappears.

## Two completely different ways to store a picture

**Raster images are made of pixels** — a fixed grid of coloured dots. A photo is raster: millions of tiny squares that, from a distance, blend into an image. JPG, PNG, and WebP (see [which image format](/guides/jpg-png-webp-which-image-format/)) are all raster. Because the grid is fixed, the image only holds so much detail. Enlarge it and the computer has to invent pixels to fill the gaps — which it does by spreading and blurring what's there. That's the pixelation you see.

**Vector images are made of maths** — points, lines, curves, and fills described as instructions ("a circle of this radius, this colour, here"). There's no grid and no fixed resolution. When you scale a vector up, the computer simply recalculates the shapes at the new size, so the result is perfectly sharp at a postage stamp or a billboard. SVG, EPS, and vector PDF are the common vector formats.

The one-sentence version: **raster has a fixed amount of detail; vector has infinite detail because it's drawn fresh at every size.**

## Why this decides which file you need

**Logos, icons, type, and simple graphics → vector.** These need to appear everywhere, at every size — a favicon, a business card, a van wrap. A vector logo does all of them from one file, always crisp. This is exactly why printers and designers ask for a vector version: they can't enlarge your web PNG without wrecking it. If you only have a raster logo, enlarging it won't help — the detail was never there to begin with.

**Photographs → raster.** You can't meaningfully store a photo as vector — real-world images are too complex to describe as shapes. Photos are raster by nature, which is why the goal with them is capturing *enough* resolution for the job, not converting them to vector.

**The trap:** converting a raster logo *to* a vector file (SVG/EPS) does not magically restore quality. Automatic tracing approximates the shapes and usually looks rough on anything but the simplest marks. A true vector logo has to be *created* as vector (by a designer, from the original artwork), not converted from a small PNG after the fact. If you have the original vector, guard it — it's the master everything else comes from.

## Resolution only matters for raster

Because vectors have no pixels, "DPI" and "resolution" are meaningless for them — a vector is sharp at any size, full stop. Resolution is purely a raster concern: a raster image needs enough pixels for how big it'll be shown. 72 pixels per inch is fine on screen; print wants around 300. (More on this in [print-ready PDFs](/guides/print-ready-pdfs-explained/).) When a printer asks for "300 DPI *or* vector," they're offering you both routes to a sharp result: enough pixels, or no pixels at all.

## How they meet in PDFs

PDF is interesting because it holds both. A PDF exported from a design or word processor keeps text and drawn shapes as vector (sharp at any zoom) while storing any photos inside it as raster. That's why you can zoom into a well-made PDF and the text stays crisp while a photo eventually blurs — you're seeing vector and raster side by side in the same file. It's also why converting text to outlines (vector shapes) before printing removes font-dependency without any quality loss: outlines are vector.

## The quick rule

- **Does it need to scale to any size and stay perfectly sharp — a logo, icon, or graphic?** → vector (SVG, EPS, vector PDF).
- **Is it a photograph or a realistic image?** → raster (JPG for photos, PNG for graphics with transparency).
- **Being asked for a vector and only have a raster?** → you need the *original* artwork re-created as vector; enlarging or auto-tracing the raster won't fix it.
- **Print job?** → vector for logos and type, 300 DPI raster for photos.

Keep your master files: the vector original of your logo, and the highest-resolution original of every photo. Everything you send is a copy exported from those — never the only version you have.

You can convert, resize, and compress raster images, and convert documents to and from PDF, entirely in your browser, with nothing uploaded. Browse the [free tools here](/) or the full [130+ tool toolkit at pdf.freeforyou.tools](https://pdf.freeforyou.tools/). Just remember the one thing no tool can do: add detail that was never captured in the first place.
