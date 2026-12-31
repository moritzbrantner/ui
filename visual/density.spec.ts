import { expect, test, type Page } from "@playwright/test";

import { builtInUiThemeNames } from "../src/theme-metadata";
import { uiDensityNames } from "../src/token-metadata";
import { uiTokenNames } from "../src/token-names";

type DensityName = (typeof uiDensityNames)[number];
type Measurement = Awaited<ReturnType<typeof measure>>;

test.use({ viewport: { width: 1440, height: 900 } });

for (const theme of builtInUiThemeNames) {
  test(`density on a div renders like density on the page in ${theme}`, async ({ page }) => {
    await gotoStory(page, "design-system-density--on-any-element", theme, "density-page");

    const nested = await measureEach((density) => measure(page, `density-nested-${density}`));
    const onPage = await measurePageDensities(page);

    for (const density of uiDensityNames) {
      expect(nested[density], `${density} on a div`).toEqual(onPage[density]);
    }

    // The page is comfortable now: a part of it still chooses its own density.
    expect(await measure(page, "density-nested-compact"), "compact inside comfortable").toEqual(
      onPage.compact,
    );
  });
}

// Bobba comes first and Pulse last in `theme-scopes.css`, so each scope is tested inside a page
// theme that is declared before it and inside one that is declared after it.
for (const pageTheme of ["bobba", "pulse"] as const) {
  test(`density in a theme scope renders like density on a page of that theme, in a ${pageTheme} page`, async ({
    page,
  }) => {
    test.setTimeout(120_000);

    const onPage = {} as Record<
      (typeof builtInUiThemeNames)[number],
      Record<DensityName, Measurement>
    >;

    for (const theme of builtInUiThemeNames) {
      await gotoStory(page, "design-system-density--on-any-element", theme, "density-page");
      onPage[theme] = await measurePageDensities(page);
    }

    await gotoStory(
      page,
      "design-system-density--inside-theme-scopes",
      pageTheme,
      "density-scope-bobba-compact",
    );

    for (const theme of builtInUiThemeNames) {
      for (const density of uiDensityNames) {
        expect(
          await measure(page, `density-scope-${theme}-${density}`),
          `${theme}: ${density} on the scope`,
        ).toEqual(onPage[theme][density]);
        expect(
          await measure(page, `density-nested-${theme}-${density}`),
          `${theme}: ${density} on a div in the scope`,
        ).toEqual(onPage[theme][density]);
      }
    }
  });
}

async function gotoStory(page: Page, storyId: string, designSystem: string, testId: string) {
  await page.goto(
    `/iframe.html?id=${storyId}&globals=${encodeURIComponent(`designSystem:${designSystem}`)}`,
  );
  await expect(page.getByTestId(testId)).toBeVisible({ timeout: 30_000 });
}

/** Measures the block that follows the page, with each density set on the root element in turn. */
async function measurePageDensities(page: Page) {
  const onPage = await measureEach(async (density) => {
    await page.evaluate((value) => {
      document.documentElement.dataset.uiDensity = value;
    }, density);

    return measure(page, "density-page");
  });

  expect(onPage.compact, "the page density changes the controls").not.toEqual(onPage.comfortable);

  return onPage;
}

async function measureEach(read: (density: DensityName) => Promise<Measurement>) {
  const measurements = {} as Record<DensityName, Measurement>;

  for (const density of uiDensityNames) {
    measurements[density] = await read(density);
  }

  return measurements;
}

/** Every design token as the block computes it, and the sizes of the controls that read them. */
function measure(page: Page, testId: string) {
  return page.getByTestId(testId).evaluate((block, tokenNames) => {
    const style = (selector: string) => {
      const element = block.querySelector(selector);

      if (!element) throw new Error(`Expected ${selector} in the density block`);
      return getComputedStyle(element);
    };
    const blockStyle = getComputedStyle(block);
    const field = style("input");
    const button = style("button:first-of-type");
    const largeButton = style("button:last-of-type");
    const card = style("[data-slot='card']");
    const cardContent = style("[data-slot='card-content']");

    return {
      fieldHeight: field.height,
      fieldPaddingX: field.paddingLeft,
      buttonHeight: button.height,
      buttonPaddingX: button.paddingLeft,
      largeButtonHeight: largeButton.height,
      cardPaddingY: card.paddingTop,
      cardGap: card.rowGap,
      cardPaddingX: cardContent.paddingLeft,
      tokens: Object.fromEntries(
        tokenNames.map((name) => [name, blockStyle.getPropertyValue(name)]),
      ),
    };
  }, uiTokenNames);
}
