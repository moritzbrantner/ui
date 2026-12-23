export type PageMetadata = { title?: string; description?: string };
export type StaticPage = { route: string; file: string };

const dynamicSegment = /^\[(\w+)\]$/;

/** `scenarios/[slug]/page.tsx` becomes `/scenarios/[slug]/`. */
export function routeFromFile(file: string): string {
  if (file === "not-found.tsx") return "/404/";
  const directory = file.replace(/(^|\/)page\.tsx$/, "");
  return directory === "" ? "/" : `/${directory}/`;
}

export function resolveRoute(route: string, params: Record<string, string>): string {
  return route.replace(/\[(\w+)\]/g, (_, key: string) => {
    const value = params[key];
    if (!value || !/^[\w.~-]+$/.test(value) || /^\.+$/.test(value)) {
      throw new Error(`static-pages: invalid value for [${key}] in ${route}: ${value}`);
    }
    return value;
  });
}

/** Finds the page for a pathname. Static routes win over dynamic ones. */
export function matchRoute(
  pages: readonly StaticPage[],
  pathname: string,
): { route: string; params: Record<string, string> } | undefined {
  const wanted = pathname
    .replace(/index\.html$/, "")
    .split("/")
    .filter(Boolean);
  const matches = pages.flatMap(({ route }) => {
    const segments = route.split("/").filter(Boolean);
    if (segments.length !== wanted.length) return [];
    const params: Record<string, string> = {};
    for (const [index, segment] of segments.entries()) {
      const key = dynamicSegment.exec(segment)?.[1];
      const value = wanted[index] as string;
      if (key) params[key] = decodeURIComponent(value);
      else if (segment !== value) return [];
    }
    return [{ route, params }];
  });
  return matches.sort((a, b) => Object.keys(a.params).length - Object.keys(b.params).length)[0];
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

export function renderDocument(input: {
  html: string;
  metadata: PageMetadata;
  clientOnly: boolean;
  params: Record<string, string>;
  pathname: string;
  head: string;
  body: string;
  siteName: string;
  lang: string;
  themeScript: string;
}): string {
  const { metadata, siteName } = input;
  const title = escapeHtml(
    metadata.title && metadata.title !== siteName ? `${metadata.title} · ${siteName}` : siteName,
  );
  const description = metadata.description
    ? `<meta name="description" content="${escapeHtml(metadata.description)}"><meta property="og:description" content="${escapeHtml(metadata.description)}">`
    : "";
  const params = JSON.stringify(input.params).replaceAll("<", "\\u003c");
  return `<!doctype html><html lang="${escapeHtml(input.lang)}" class="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta property="og:title" content="${title}">${description}<script>${input.themeScript}</script>${input.head}</head><body><div id="root" data-pathname="${escapeHtml(input.pathname)}" data-client-only="${input.clientOnly}">${input.html}</div><script type="application/json" id="page-params">${params}</script>${input.body}</body></html>`;
}
