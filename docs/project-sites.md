# Project sites

Shared parts for the public sites of one project family, such as the labs.

- `ShowcaseShell` (`@moritzbrantner/ui/shell`): header, project directory, theme switch and footer. The family is data, so labs, games or tools use the same component with their own `projects`.
- `labCatalog` (`@moritzbrantner/ui/shell` and `/server`): the public labs. Add a lab in `src/lib/lab-catalog.ts`; other labs list it after their next `ui` update. A project without `href` links to its source.
- `showcaseMetadata` (`/server`): tab title, tab icon and link preview (`og:` and `twitter:` tags) for the root layout. The preview image comes from the project's `previewHref`.
- Lab preview images: this repository's Pages build draws one per `labCatalog` entry (`scripts/generate-showcase-previews.ts`) and publishes it at `https://moritzbrantner.github.io/ui/previews/<id>.png`. A lab that uses `showcaseMetadata` needs no image of its own.
- `showcaseThemeScript` (`/server`): inline script that applies the stored or system theme before first paint. The choice is shared by all sites on the same origin.

## Next.js static export

The labs use a Next.js static export, which prerenders every page.

```tsx
// app/layout.tsx
import { labCatalog, showcaseMetadata, showcaseThemeScript } from "@moritzbrantner/ui/server";

export const metadata: Metadata = showcaseMetadata(labCatalog, "3d-lab");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: showcaseThemeScript }} />
      </head>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
```

`SiteFrame` is a client component that renders `ShowcaseShell` with `linkComponent={Link}` and marks the current page with `usePathname()`. `next/link` then adds the base path to the home and page links.

Pages export their own `title` and `description`; the title becomes "Skeletons · 3D Lab". Next.js does not apply the layout's title template to `app/page.tsx`, so the home page either omits `title` or sets the whole one: `title: { absolute: "Lessons · 3D Lab" }`. A page that sets its own `openGraph` replaces the shared one, including the image.

## Content security policy

A site with a strict policy needs two entries for these parts:

- `img-src 'self' data:`, because `showcaseMetadata` puts the tab icon into the page as a `data:` image. Without `data:` the tab has no icon and the console reports a blocked image.
- The hash of `showcaseThemeScript` in `script-src`, because the script is inline. Without it every page opens in the theme written in the HTML and ignores the visitor's choice.

## Page content

Each page renders one `main`, for example `PageContent`, with its `PageHeader` inside it; the shell already provides the page banner.
