import { expect, test } from "@playwright/test";

async function estimate(page, serviceLabel: string, dropoff: string, pickup: string) {
  await page.goto("/boarding/");
  await page.locator("#stay-service").selectOption({ label: serviceLabel });
  await page.locator("#stay-dropoff").fill(dropoff);
  await page.locator("#stay-pickup").fill(pickup);
  await page.getByRole("button", { name: "Calculate my estimate" }).click();
}

test.describe("academy stay estimator", () => {
  test("academy page uses Bronze and Gold labels and keeps the compliance banner", async ({ page }) => {
    await page.goto("/boarding/");
    await expect(page.getByRole("heading", { name: "Crowned K9s Academy Bronze" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Crowned K9s Academy Gold" })).toBeVisible();
    await expect(page.locator(".compliance-banner")).toContainText("board-and-train programs only");
    await expect(page.getByText("Basic Board & Train")).toHaveCount(0);
    await expect(page.getByText("Advanced Board & Train")).toHaveCount(0);
    await expect(page.getByText("Two-Week Academy Gold — $2,500")).toBeVisible();
  });

  test("bronze standard uses calendar days at $95", async ({ page }) => {
    await estimate(page, "Bronze — Standard ($95/day)", "2027-03-04", "2027-03-05");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$190");
    await expect(page.locator("#stay-estimator-days")).toHaveText("2 calendar days");
    await expect(page.locator("#stay-estimator-cta")).toHaveText("Check Bronze Availability");
  });

  test("bronze member rate uses calendar days at $80", async ({ page }) => {
    await estimate(page, "Bronze — Member/Graduate ($80/day)", "2027-03-04", "2027-03-04");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$80");
    await expect(page.locator("#stay-estimator-days")).toHaveText("1 calendar day");
  });

  test("gold short stay uses the daily rate and 14 days use the two-week package", async ({ page }) => {
    await estimate(page, "Gold — Daily, package, or extended stay", "2027-03-01", "2027-03-13");
    await expect(page.locator("#stay-estimator-days")).toHaveText("13 calendar days");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$2,340");

    await estimate(page, "Gold — Daily, package, or extended stay", "2027-03-01", "2027-03-14");
    await expect(page.locator("#stay-estimator-days")).toHaveText("14 calendar days");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$2,500");
    await expect(page.locator("#stay-estimator-rate")).toHaveText("2-week package");
  });

  test("gold package windows stay unchanged", async ({ page }) => {
    await estimate(page, "Gold — Daily, package, or extended stay", "2027-03-01", "2027-03-20");
    await expect(page.locator("#stay-estimator-days")).toHaveText("20 calendar days");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$2,500");

    await estimate(page, "Gold — Daily, package, or extended stay", "2027-03-01", "2027-03-21");
    await expect(page.locator("#stay-estimator-days")).toHaveText("21 calendar days");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$3,250");

    await estimate(page, "Gold — Daily, package, or extended stay", "2027-03-01", "2027-03-28");
    await expect(page.locator("#stay-estimator-days")).toHaveText("28 calendar days");
    await expect(page.locator("#stay-estimator-total")).toHaveText("$4,000");
  });

  test("invalid dates are rejected", async ({ page }) => {
    await page.goto("/boarding/");
    await page.getByRole("button", { name: "Calculate my estimate" }).click();
    await expect(page.locator("#stay-estimator-error")).toHaveText("Choose both a drop-off date and a pickup date.");
  });
});
