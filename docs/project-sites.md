# Project sites

Shared parts for the public sites of one project family, such as the labs.

- `ShowcaseShell` (`@moritzbrantner/ui/shell`): header, project directory, theme switch and footer. The family is data, so labs, games or tools use the same component with their own `projects`.
- `labCatalog` (`@moritzbrantner/ui/shell` and `/server`): the public labs. Add a lab in `src/lib/lab-catalog.ts`; other labs list it after their next `ui` update. Omit the published site until one exists; the entry then links to the source.
- `showcaseThemeScript` (`/server`): inline script that applies the stored or system theme before first paint. The choice is shared by all sites on the same origin.

## Next.js static export

The labs use a Next.js static export, which prerenders every page.

```tsx
// app/layout.tsx
import { showcaseThemeScript } from "@moritzbrantner/ui/server";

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

Each page renders one `main`, for example `PageContent`, with its `PageHeader` inside it; the shell already provides the page banner.
