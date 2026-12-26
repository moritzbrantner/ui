import { expect, test } from "@playwright/test";

const linkHeight = 40;

test("keeps eight building blocks in two lines on a phone and reveals the rest", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/iframe.html?id=shell-showcase-shell--many-building-blocks");

  const section = page.locator('[data-slot="showcase-built-with"]');
  const links = section.getByRole("link");
  const more = section.getByRole("button", { name: "and 3 more" });

  await expect(links).toHaveCount(5);
  await expect(more).toBeVisible();
  const list = await section.getByRole("list").boundingBox();
  expect(list?.height).toBeLessThanOrEqual(2 * linkHeight);

  await more.click();
  await expect(links).toHaveCount(8);
  await expect(links.nth(5)).toBeFocused();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  await expect(links).toHaveCount(8);
  await expect(more).toBeHidden();
});
