import { expect, test } from "@playwright/test";

test.describe("2027 public prices and labels", () => {
  test("training page shows approved private and transformation prices", async ({ page }) => {
    await page.goto("/training/");
    await expect(page.locator("#plan-private .price")).toHaveText("$175");
    await expect(page.locator("#plan-ttp")).toContainText("$500");
    await expect(page.locator("#plan-ttp")).toContainText("$650");
    await expect(page.locator("#plan-ttp")).toContainText("Save $25");
    await expect(page.locator("#plan-ttp")).toContainText("save $50");
    await expect(page.locator("#plan-academy")).toContainText("$2,500");
    await expect(page.locator("#plan-academy")).toContainText("$3,250");
    await expect(page.getByText("Elite & Academy grads: $125")).toBeVisible();
    await expect(page.getByText("Online foundations are $100 per session. In person is $150")).toBeVisible();
    await expect(page.getByText("$150", { exact: true })).toHaveCount(0);
  });

  test("homepage exposes the four intention entry points", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "I need somewhere I trust to care for my dog." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "I need professional help transforming my dog's behavior." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "I want to learn how to train my own dog." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "I want help finding and raising the right puppy." })).toBeVisible();
    await expect(page.getByText("20 pups placed")).toBeVisible();
  });

  test("placement ranges and university fees stay unchanged", async ({ page }) => {
    await page.goto("/premium-puppy-placement/");
    await expect(page.locator(".concierge-fee")).toContainText("$4,000–$8,000");
    await page.locator("#program-details details").filter({ hasText: "what’s included" }).locator("summary").click();
    await expect(page.getByText("$6,000–$7,000").first()).toBeVisible();
    await expect(page.getByText("20 pups officially placed")).toBeVisible();

    await page.goto("/university/");
    await expect(page.getByText("$10")).toBeVisible();
    await expect(page.getByText("$160")).toBeVisible();
    await expect(page.getByText("$125 per private session")).toBeVisible();
    await expect(page.getByText("$80/day Academy Bronze")).toBeVisible();
  });
});
