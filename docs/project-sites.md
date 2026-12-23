# Project sites

Shared parts for the public sites of one project family, such as the labs.

- `ShowcaseShell` (`@moritzbrantner/ui/shell`): header, project directory, theme switch and footer. The family is data, so labs, games or tools use the same component with their own `projects`.
- `labCatalog` (`@moritzbrantner/ui/shell`): the public labs. Add a lab in `src/lib/lab-catalog.ts`; other labs list it after their next `ui` update. Omit the published site until one exists; the entry then links to the source.
- `staticPages` (`@moritzbrantner/ui/vite`): Vite plugin that prerenders each page and hydrates it.

The stored theme is shared by all sites on the same origin.

## Setup

```ts
// vite.config.ts
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { staticPages } from "@moritzbrantner/ui/vite";

export default defineConfig({
  base: "/crdt-lab/",
  plugins: [
    react(),
    tailwindcss(),
    staticPages({ siteName: "CRDT Lab", styles: "app/globals.css" }),
  ],
});
```

## Pages

| File                             | Result                                                         |
| -------------------------------- | -------------------------------------------------------------- |
| `app/page.tsx`                   | `index.html`                                                   |
| `app/scenarios/page.tsx`         | `scenarios/index.html`                                         |
| `app/algorithms/[slug]/page.tsx` | one file per entry of `generateStaticParams()`                 |
| `app/not-found.tsx`              | `404.html`                                                     |
| `app/layout.tsx`                 | wraps every page and receives `pathname` without the base path |

A page exports a default component and may export `metadata` or `generateMetadata({ params })` with `title` and `description`. `params` is a plain object. Export `clientOnly = true` only for a page that cannot render without a browser.

Each page renders one `main`, for example `PageContent`, with its `PageHeader` inside it; the shell already provides the page banner.

Prefix internal links with `import.meta.env.BASE_URL`. Code that needs `window`, WebAssembly or WebGPU belongs in an effect, so the page still prerenders.

Why Vite with prerendering: on one page with the same `ui` components (2026-12-23, 4x CPU slowdown, 10 Mbit/s, 40 ms latency, median of 5 loads), it shipped 93 kB of JavaScript and painted after 268 ms. A static Next.js export shipped 162 kB and painted after 340 ms; Vite without prerendering painted after 468 ms.
