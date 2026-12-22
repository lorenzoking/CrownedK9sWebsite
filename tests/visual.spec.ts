import { test, expect } from "@playwright/test";

const pages = ["/", "/training/", "/premium-puppy-placement/", "/boarding/", "/contact/", "/find-my-dogs-program/"];

for (const path of pages) {
  test.describe(`${path} layout`, () => {
    test(`no horizontal overflow on ${path}`, async ({ page }) => {
      await page.goto(path);
      const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientW = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollW, "page should not overflow horizontally").toBeLessThanOrEqual(clientW + 1);
    });

    test(`main content is visible on ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("h1").first()).toBeVisible();
    });
  });
}

test.describe("Mobile layout checks", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("homepage and academy pages do not scroll horizontally on mobile", async ({ page }) => {
    for (const path of ["/", "/boarding/", "/training/", "/find-my-dogs-program/"]) {
      await page.goto(path);
      const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientW = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollW).toBeLessThanOrEqual(clientW + 1);
      await expect(page.locator("h1").first()).toBeVisible();
    }
  });

  test("mobile navigation toggle is available", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".nav-toggle-label")).toBeVisible();
    await page.locator(".nav-toggle-label").click();
    await expect(page.locator("nav")).toBeVisible();
    await expect(page.locator("nav").getByRole("link", { name: "Academy" })).toBeVisible();
  });
});
