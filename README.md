# freeforyou.tools

The hub for **freeforyou.tools** — free, private, browser-based PDF and
document tools. Every file is processed locally in the browser (WebAssembly +
JavaScript); nothing is uploaded, no login, no watermark, no paywall.

Built with [Astro](https://astro.build/). PDF work uses `pdf-lib`, `pdf.js`,
`comlink` workers and `fflate`.

## Develop

```bash
npm install
npm run dev      # start the dev server
npm run build    # static build to dist/
npm run preview  # preview the build
npm test         # run vitest
```

## Structure

- `src/pages/` — routes, including `src/pages/pdf/` for individual tools
- `src/tools/` — tool engines (doc generators, file tools) and their configs
- `src/lib/pdf/` — in-browser PDF operations and the worker
- `src/components/` — shared Astro components (tool shell, SEO JSON-LD, FAQ)
- `public/llms.txt`, `public/robots.txt` — crawler/AI-assistant metadata

Sibling repos: `freeforyou` (the pdf.freeforyou.tools Next.js app) and
`freeforyou-landing`.
