// @vitest-environment node
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { compile } from "tailwindcss";
import { expect, test } from "vitest";

const packageRoot = path.resolve(import.meta.dirname, "..");
const requireFromPackage = createRequire(path.join(packageRoot, "package.json"));

function resolveStylesheet(id: string, base: string) {
  if (id.startsWith(".")) return path.resolve(base, id);
  if (id.startsWith("@moritzbrantner/ui/")) {
    return path.join(packageRoot, id.slice("@moritzbrantner/ui/".length));
  }
  if (id === "tailwindcss") return requireFromPackage.resolve("tailwindcss/index.css");
  if (id === "tw-animate-css") {
    return path.join(packageRoot, "node_modules/tw-animate-css/dist/tw-animate.css");
  }
  return requireFromPackage.resolve(id);
}

/** Builds an app stylesheet with the two imports from the README. */
async function buildAppStyles(theme: string, appCss = "") {
  const { build } = await compile(
    `@import "@moritzbrantner/ui/${theme}/styles.css";
     @import "@moritzbrantner/ui/component-sources.css";
     ${appCss}`,
    {
      base: packageRoot,
      async loadStylesheet(id, base) {
        const file = resolveStylesheet(id, base);
        return { path: file, base: path.dirname(file), content: await readFile(file, "utf8") };
      },
    },
  );
  return build(["rounded-md", "slide-in-from-top-2"]);
}

test.each(["bobba", "zleek", "atlas", "studio", "paper", "scholia", "pop", "pulse"])(
  "an app stylesheet on the %s theme defines the radius and spacing variables it reads",
  async (theme) => {
    const css = await buildAppStyles(theme);
    const read = [...css.matchAll(/var\((--(?:radius|spacing)[\w-]*)\)/g)].map(([, name]) => name);
    expect(read).toContain("--spacing");
    for (const name of new Set(read)) expect(css).toMatch(new RegExp(`^\\s*${name}:`, "m"));
  },
);

test("an app can still set its own spacing and radius steps", async () => {
  const css = await buildAppStyles("studio", "@theme { --spacing: 5px; --radius-md: 1px; }");
  expect(css).toMatch(/:root, :host \{[^}]*--radius-md: 1px;/);
  expect(css).toMatch(/:root, :host \{[^}]*--spacing: 5px;/);
  expect(css).toMatch(/:where\(:root\) \{\s*--spacing: 0\.25rem;/);
});
