import { expect, test, type Page } from "@playwright/test";

const themes = ["bobba", "zleek", "atlas", "studio", "paper", "scholia", "pop", "pulse"] as const;
const minimumTextContrast = 4.5;

/** Text whose colour has to follow the surface it sits on. */
const cases = [
  { storyId: "components-stable-kbd--surfaces", selector: '[data-slot="kbd"]', count: 10 },
  { storyId: "components-stable-kbd--in-dialog", selector: '[data-slot="kbd"]', count: 2 },
  {
    storyId: "components-stable-toast--destructive",
    selector: ["title", "description", "action"]
      .map((part) => `[data-slot="toast-${part}"]`)
      .join(),
    count: 3,
  },
  {
    storyId: "components-collaboration-live-overlays--shared-canvas",
    selector: '[data-slot="live-cursor"] > span',
    count: 2,
  },
] as const;

for (const { storyId, selector, count } of cases) {
  for (const theme of themes) {
    test(`${storyId} is readable in ${theme}`, async ({ page }) => {
      for (const mode of ["light", "dark"] as const) {
        await openStory(page, storyId, theme, mode);
        await expect(page.locator(selector)).toHaveCount(count);
        await expect
          .poll(() => lowContrastText(page, selector), { message: `${theme}/${mode}` })
          .toEqual([]);
      }
    });
  }
}

async function openStory(page: Page, storyId: string, theme: string, mode: string) {
  const globals = encodeURIComponent(`designSystem:${theme};theme:${mode}`);
  await page.goto(`/iframe.html?id=${storyId}&globals=${globals}`);
  await page.waitForFunction(
    () =>
      (
        window as typeof window & {
          __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } };
        }
      ).__STORYBOOK_PREVIEW__?.currentRender?.phase === "finished",
  );
}

/**
 * Paints the background colours from the page down to each element on a canvas, so translucent
 * colours are measured as they appear, and lists the elements below the minimum. Background
 * images are not measured.
 */
function lowContrastText(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((elements, minimum) => {
    const context = document
      .createElement("canvas")
      .getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D;
    const paint = (color: string) => {
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
    };
    const luminance = () => {
      const [red, green, blue] = [...context.getImageData(0, 0, 1, 1).data].map((value) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };

    return elements.flatMap((element) => {
      const layers: string[] = [];
      for (let node: Element | null = element; node; node = node.parentElement) {
        layers.unshift(getComputedStyle(node).backgroundColor);
      }
      paint("white");
      layers.forEach(paint);
      const background = luminance();
      paint(getComputedStyle(element).color);
      const text = luminance();
      const ratio = (Math.max(background, text) + 0.05) / (Math.min(background, text) + 0.05);
      const surface = element.parentElement?.closest("[data-slot]")?.getAttribute("data-slot");
      return ratio < minimum
        ? [`"${element.textContent}" in ${surface ?? "page"}: ${ratio.toFixed(2)}`]
        : [];
    });
  }, minimumTextContrast);
}
