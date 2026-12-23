// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { build, createServer, preview } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

import { staticPages } from "./static-pages";
import { matchRoute, renderDocument, resolveRoute, routeFromFile } from "./static-pages-core";

describe("static page routes", () => {
  test("maps files to routes and prefers static matches", () => {
    expect(routeFromFile("page.tsx")).toBe("/");
    expect(routeFromFile("a/[slug]/page.tsx")).toBe("/a/[slug]/");
    const pages = ["/a/[slug]/", "/a/b/"].map((route) => ({ route, file: "" }));
    expect(matchRoute(pages, "/a/b/")).toEqual({ route: "/a/b/", params: {} });
    expect(matchRoute(pages, "/a/c")).toEqual({ route: "/a/[slug]/", params: { slug: "c" } });
    expect(matchRoute(pages, "/a/")).toBeUndefined();
  });

  test("refuses params that would leave the output directory", () => {
    for (const slug of ["..", ".", "a/b", ""]) {
      expect(() => resolveRoute("/[slug]/", { slug })).toThrow(/invalid value/);
    }
  });

  test("escapes metadata and params", () => {
    const html = renderDocument({
      html: "",
      metadata: { title: '"<x>' },
      clientOnly: false,
      params: { a: "</script>" },
      pathname: "/",
      head: "",
      body: "",
      siteName: "S",
      lang: "en",
      themeScript: "",
    });
    expect(html).not.toContain("<x>");
    expect(html).not.toContain('{"a":"</script>');
  });
});

describe("static page build", () => {
  // Inside the package so that the fixture resolves the installed React.
  const root = mkdtempSync(path.join(process.cwd(), ".cache-static-pages-"));
  const write = (file: string, content: string) => {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), content);
  };
  const read = (file: string) => readFileSync(path.join(root, "dist", file), "utf8");

  beforeAll(async () => {
    write("package.json", '{"type":"module"}');
    write("styles.css", "body{color:red}");
    write(
      "app/layout.tsx",
      "export default ({children, pathname}) => <main data-at={pathname}>{children}</main>;",
    );
    write(
      "app/page.tsx",
      'export const metadata = {title: "Home"}; export default () => <h1>Hello</h1>;',
    );
    write(
      "app/live/page.tsx",
      "export const clientOnly = true; export default () => <p>{window.name}</p>;",
    );
    write(
      "app/item/[slug]/page.tsx",
      'export const generateStaticParams = () => [{slug: "one"}, {slug: "two"}]; export const generateMetadata = ({params}) => ({title: params.slug}); export default ({params}) => <p>Item {params.slug}</p>;',
    );
    write(
      "vite.config.ts",
      `import { staticPages } from ${JSON.stringify(path.resolve("src/vite/static-pages.ts"))};
export default { base: "/demo/", plugins: [staticPages({ siteName: "Demo", styles: "styles.css" })] };`,
    );
    await build({ root, logLevel: "error", configFile: path.join(root, "vite.config.ts") });
  }, 60_000);
  afterAll(() => rmSync(root, { recursive: true, force: true }));

  test("prerenders pages with their own assets under the base path", () => {
    expect(staticPages({ siteName: "x" }).name).toContain("static-pages");
    const home = read("index.html");
    expect(home).toContain('<main data-at="/"><h1>Hello</h1></main>');
    expect(home).toContain("<title>Home · Demo</title>");
    expect(home).toMatch(/<link rel="stylesheet" href="\/demo\/assets\/[^"]+\.css">/);
    const script = /<script type="module" src="\/demo\/([^"]+)">/.exec(home)?.[1] ?? "";
    expect(read(script).length).toBeGreaterThan(0);
  });

  test("writes one file per static param and leaves client-only pages empty", () => {
    expect(read("item/one/index.html")).toContain("one · Demo");
    expect(read("item/two/index.html")).toContain('data-at="/item/two/"');
    expect(read("live/index.html")).toContain('data-client-only="true"></div>');
  });

  test("serves the same routes in preview and in development", async () => {
    const configFile = path.join(root, "vite.config.ts");
    const previewServer = await preview({
      root,
      configFile,
      logLevel: "error",
      preview: { port: 0 },
    });
    const devServer = await createServer({
      root,
      configFile,
      logLevel: "error",
      server: { port: 0 },
    });
    try {
      await devServer.listen();
      for (const origin of [previewServer, devServer].map(
        (server) => server.resolvedUrls?.local[0],
      )) {
        const item = await fetch(`${origin}item/one/`);
        expect(item.status).toBe(200);
        expect(await item.text()).toContain("one · Demo");
      }
      const page = await (await fetch(`${devServer.resolvedUrls?.local[0]}item/one/`)).text();
      const entry = /src="([^"]+client-[^"]+)"/.exec(page)?.[1] ?? "";
      expect(entry).toMatch(/^\/demo\/@id\//);
      const script = await fetch(new URL(entry, devServer.resolvedUrls?.local[0]));
      expect(script.headers.get("content-type")).toContain("javascript");
    } finally {
      await previewServer.close();
      await devServer.close();
    }
  }, 30_000);
});
