import { existsSync, readFileSync, readdirSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

import type { Plugin, ResolvedConfig, ViteDevServer } from "vite";

import { showcaseThemeScript } from "../components/shell/showcase-shell";
import {
  type PageMetadata,
  type StaticPage,
  matchRoute,
  renderDocument,
  resolveRoute,
  routeFromFile,
} from "./static-pages-core";

export type StaticPagesOptions = {
  /** Directory with `page.tsx` files, relative to the Vite root. */
  appDir?: string;
  /** Global stylesheet imported by every page, relative to the Vite root. */
  styles?: string;
  /** Site name appended to page titles. */
  siteName: string;
  lang?: string;
};

type ServerModule = {
  listPaths(route: string): Promise<Record<string, string>[]>;
  render(
    route: string,
    params: Record<string, string>,
  ): Promise<{ html: string; metadata: PageMetadata; clientOnly: boolean }>;
};

// Vite ignores module URLs that end in a slash, so entries use the page index, not the route.
const clientPrefix = "virtual:static-pages/client-";
const serverId = "virtual:static-pages/server";
const ssrDir = "node_modules/.static-pages";

/**
 * Prerenders every `app/**\/page.tsx` to its own HTML file and hydrates it.
 *
 * A page exports a default component and optionally `metadata`, `clientOnly`
 * (skip prerendering), and, for `[param]` directories, `generateStaticParams`.
 * `app/layout.tsx`, when present, wraps every page. `app/not-found.tsx` becomes
 * `404.html`.
 */
export function staticPages(options: StaticPagesOptions): Plugin {
  const appDir = options.appDir ?? "app";
  let config: ResolvedConfig;
  let pages: StaticPage[] = [];
  let ssrBuild = false;

  const scan = (root: string) => {
    const absolute = path.join(root, appDir);
    if (!existsSync(absolute)) throw new Error(`static-pages: ${absolute} does not exist`);
    pages = readdirSync(absolute, { recursive: true, encoding: "utf8" })
      .map((file) => file.split(path.sep).join("/"))
      .filter((file) => /(^|\/)page\.tsx$/.test(file) || file === "not-found.tsx")
      .sort()
      .map((file) => ({ route: routeFromFile(file), file: path.join(absolute, file) }));
    if (pages.length === 0) throw new Error(`static-pages: no page.tsx in ${absolute}`);
  };

  const layoutFile = () => {
    const file = path.join(config.root, appDir, "layout.tsx");
    return existsSync(file) ? file : undefined;
  };
  const layoutImport = () => {
    const file = layoutFile();
    return file
      ? `import Layout from ${JSON.stringify(file)};`
      : `const Layout = ({ children }) => children;`;
  };
  const toDocument = (
    page: Awaited<ReturnType<ServerModule["render"]>>,
    pathname: string,
    params: Record<string, string>,
    head: string,
    body: string,
  ) =>
    renderDocument({
      ...page,
      params,
      head,
      body,
      pathname,
      siteName: options.siteName,
      lang: options.lang ?? "en",
      themeScript: showcaseThemeScript,
    });

  return {
    name: "moritzbrantner:static-pages",

    config(user, env) {
      // The preview server only serves the finished files.
      if (env.isPreview) return { appType: "mpa" };
      scan(path.resolve(user.root ?? "."));
      ssrBuild = Boolean(env.isSsrBuild);
      if (env.command !== "build" || ssrBuild) return { appType: "custom" };
      return {
        appType: "custom",
        build: {
          manifest: true,
          rollupOptions: {
            input: Object.fromEntries(
              pages.map((_, index) => [`page-${index}`, `${clientPrefix}${index}`]),
            ),
          },
        },
      };
    },

    configResolved(resolved) {
      config = resolved;
    },

    resolveId(id) {
      if (id.startsWith(clientPrefix) || id === serverId) return `\0${id}`;
      return undefined;
    },

    load(id) {
      if (id.startsWith(`\0${clientPrefix}`)) {
        const page = pages[Number(id.slice(clientPrefix.length + 1))];
        if (!page) throw new Error(`static-pages: unknown entry ${id}`);
        const styles = options.styles
          ? `import ${JSON.stringify(path.join(config.root, options.styles))};`
          : "";
        return `${styles}
import { createElement } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
${layoutImport()}
import Page from ${JSON.stringify(page.file)};
const root = document.getElementById("root");
const params = JSON.parse(document.getElementById("page-params").textContent);
const pathname = root.dataset.pathname;
const app = createElement(Layout, { pathname }, createElement(Page, { params }));
if (root.dataset.clientOnly === "true") createRoot(root).render(app);
else hydrateRoot(root, app);
`;
      }
      if (id === `\0${serverId}`) {
        const loaders = pages
          .map(
            (page) => `${JSON.stringify(page.route)}: () => import(${JSON.stringify(page.file)})`,
          )
          .join(",\n");
        return `import { createElement } from "react";
import { renderToString } from "react-dom/server";
${layoutImport()}
const pages = {${loaders}};
export async function listPaths(route) {
  const page = await pages[route]();
  if (!route.includes("[")) return [{}];
  if (!page.generateStaticParams) throw new Error("static-pages: " + route + " needs generateStaticParams");
  return page.generateStaticParams();
}
export async function render(route, params) {
  const page = await pages[route]();
  const metadata = page.generateMetadata ? await page.generateMetadata({ params }) : (page.metadata ?? {});
  const clientOnly = page.clientOnly === true;
  const pathname = route.replace(/\\[(\\w+)\\]/g, (_, key) => params[key]);
  const html = clientOnly ? "" : renderToString(createElement(Layout, { pathname }, createElement(page.default, { params })));
  return { html, metadata, clientOnly };
}`;
      }
      return undefined;
    },

    configureServer(server: ViteDevServer) {
      return () => {
        server.middlewares.use((request, response, next) => {
          void (async () => {
            const url = new URL(request.originalUrl ?? "/", "http://localhost");
            const base = config.base.startsWith("/") ? config.base : "/";
            const pathname = `/${url.pathname.slice(base.length)}`;
            const match = matchRoute(pages, pathname);
            if (!match) return next();
            // Vite prepends the base path when it transforms the document.
            const index = pages.findIndex(({ route }) => route === match.route);
            const module = (await server.ssrLoadModule(serverId)) as ServerModule;
            const page = await module.render(match.route, match.params);
            const script = `<script type="module" src="/@id/__x00__${clientPrefix}${index}"></script>`;
            const html = toDocument(page, pathname, match.params, "", script);
            response.setHeader("content-type", "text/html");
            response.end(await server.transformIndexHtml(url.pathname, html));
          })().catch((error: unknown) => {
            if (error instanceof Error) server.ssrFixStacktrace(error);
            next(error);
          });
        });
      };
    },

    async closeBundle(error?: Error) {
      if (error || config.command !== "build" || ssrBuild) return;
      const outDir = path.resolve(config.root, config.build.outDir);
      const manifestPath = path.join(outDir, ".vite/manifest.json");
      const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Record<
        string,
        { file: string; css?: string[]; imports?: string[]; src?: string; name?: string }
      >;
      const { build } = await import("vite");
      const ssrOut = path.resolve(config.root, ssrDir);
      await build({
        root: config.root,
        configFile: config.configFile || false,
        logLevel: "warn",
        mode: config.mode,
        build: {
          ssr: true,
          outDir: ssrOut,
          emptyOutDir: true,
          copyPublicDir: false,
          manifest: false,
          rollupOptions: { input: { server: serverId }, output: { entryFileNames: "[name].mjs" } },
        },
      });
      const module = (await import(
        `${pathToFileURL(path.join(ssrOut, "server.mjs")).href}?t=${Date.now()}`
      )) as ServerModule;

      for (const [index, page] of pages.entries()) {
        const entryKey = Object.keys(manifest).find(
          (key) => manifest[key]?.name === `page-${index}`,
        );
        if (!entryKey) throw new Error(`static-pages: no client entry for ${page.route}`);
        const css = new Set<string>();
        const scripts = new Set<string>();
        const visit = (key: string) => {
          const chunk = manifest[key];
          if (!chunk || scripts.has(chunk.file)) return;
          scripts.add(chunk.file);
          chunk.imports?.forEach(visit);
          chunk.css?.forEach((file) => css.add(file));
        };
        visit(entryKey);
        const [entry, ...preloads] = scripts;
        const head = [
          ...[...css].map((file) => `<link rel="stylesheet" href="${config.base}${file}">`),
          ...preloads.map((file) => `<link rel="modulepreload" href="${config.base}${file}">`),
        ].join("");
        const body = `<script type="module" src="${config.base}${entry}"></script>`;
        for (const params of await module.listPaths(page.route)) {
          const pathname = resolveRoute(page.route, params);
          const rendered = await module.render(page.route, params);
          const target =
            page.route === "/404/"
              ? path.join(outDir, "404.html")
              : path.join(outDir, pathname, "index.html");
          await mkdir(path.dirname(target), { recursive: true });
          await writeFile(target, toDocument(rendered, pathname, params, head, body));
        }
      }
      await writeFile(path.join(outDir, ".nojekyll"), "");
      await rm(path.dirname(manifestPath), { recursive: true });
      await rm(ssrOut, { recursive: true });
      // Fail here instead of on the published site when no home page was written.
      await readFile(path.join(outDir, "index.html"));
    },
  };
}

export type { PageMetadata };
/** Props passed to `app/layout.tsx`. */
export type LayoutProps = { pathname: string; children: import("react").ReactNode };
