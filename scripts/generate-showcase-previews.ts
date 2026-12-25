#!/usr/bin/env bun
/**
 * Draws one link preview image per catalogue entry. The Pages build publishes them at the
 * `previewHref` of each entry, so a site gets its image without shipping one.
 *
 * Usage: bun scripts/generate-showcase-previews.ts [output directory]
 */
import { mkdirSync } from "node:fs";
import path from "node:path";

import { chromium } from "playwright";

import type { ShowcaseProject } from "../src/components/shell/showcase-shell";
import { labCatalog } from "../src/lib/lab-catalog";
import { showcasePreviewSize, showcaseTopicColor } from "../src/lib/showcase-metadata";

const outputDir = path.resolve(process.argv[2] ?? "storybook-static/previews");

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

function previewHtml(project: ShowcaseProject, projects: readonly ShowcaseProject[]) {
  const address = (project.href ?? project.sourceHref).replace(/^https:\/\/|\/$/g, "");
  return `<!doctype html><meta charset="utf-8"><style>
body{margin:0;box-sizing:border-box;width:100vw;height:100vh;padding:72px 80px;display:flex;flex-direction:column;
background:#12101c;color:#fff;font-family:system-ui,"Liberation Sans",sans-serif;border-left:32px solid ${showcaseTopicColor(project, projects)}}
p{margin:0}.topic,.address{font-size:32px;color:#c4c0d4}
h1{margin:auto 0 24px;font-size:120px;line-height:1.05;letter-spacing:-.03em}
.summary{font-size:44px;line-height:1.35;margin-bottom:auto}
</style><p class="topic">${escapeHtml(project.topic)}</p><h1>${escapeHtml(project.name)}</h1>
<p class="summary">${escapeHtml(project.summary)}</p><p class="address">${escapeHtml(address)}</p>`;
}

mkdirSync(outputDir, { recursive: true });
const browser = await chromium.launch();

try {
  const page = await browser.newPage({ viewport: showcasePreviewSize });

  for (const project of labCatalog) {
    if (!project.previewHref) continue;
    await page.setContent(previewHtml(project, labCatalog));
    await page.screenshot({
      path: path.join(outputDir, path.basename(new URL(project.previewHref).pathname)),
    });
  }
} finally {
  await browser.close();
}

console.log(`Drew the link preview images in ${outputDir}.`);
