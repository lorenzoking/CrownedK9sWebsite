import { expect, test } from "@playwright/test";

async function answerQuestion(page, answer: string) {
  await page.getByRole("button", { name: answer, exact: true }).click();
}

test.describe("training program finder", () => {
  test("training page CTA opens the dedicated quiz page", async ({ page }) => {
    await page.goto("/training");

    await page.getByRole("link", { name: "Not sure? Take the 5-question match" }).click();

    await expect(page).toHaveURL(/\/find-my-dogs-program\/?$/);
    await expect(
      page.getByRole("heading", { name: "Not sure which Crowned K9s path you need?" })
    ).toBeVisible();
    await expect(page.locator("[data-quiz-progress-label]")).toHaveText("Question 1 of 5");
    await expect(page.getByText("Find My Puppy")).toBeVisible();
    await expect(page.getByText("never appear")).toHaveCount(0);
  });

  test("trusted care answers recommend Academy Bronze", async ({ page }) => {
    await page.goto("/find-my-dogs-program");
    const quizSection = page.locator("#find-my-dogs-program");

    await answerQuestion(page, "I need trusted care for my existing dog.");
    await answerQuestion(page, "Maintain existing manners and structure.");
    await answerQuestion(page, "Finding someone I trust.");
    await answerQuestion(page, "$500–$1,499.");
    await answerQuestion(page, "Within 30 days.");

    await expect(quizSection.getByRole("heading", { name: "Crowned K9s Academy Bronze" })).toBeVisible();
    await expect(quizSection.getByRole("link", { name: "Check Bronze Availability" })).toBeVisible();
    await expect(quizSection.getByRole("link", { name: "See Program Details" })).toHaveAttribute("href", "/boarding#bronze");
  });

  test("professional training with limited time recommends Academy Gold", async ({ page }) => {
    await page.goto("/find-my-dogs-program");
    const quizSection = page.locator("#find-my-dogs-program");

    await answerQuestion(page, "My dog needs professional training.");
    await answerQuestion(page, "Improve obedience or behavior.");
    await answerQuestion(page, "Limited time to train.");
    await answerQuestion(page, "$1,500–$3,999.");
    await answerQuestion(page, "As soon as possible.");

    await expect(quizSection.getByRole("heading", { name: "Crowned K9s Academy Gold" })).toBeVisible();
    await expect(quizSection.getByRole("link", { name: "Schedule a Gold Consultation" })).toBeVisible();
  });

  test("owner-led learning recommends Transformation Training", async ({ page }) => {
    await page.goto("/find-my-dogs-program");
    const quizSection = page.locator("#find-my-dogs-program");

    await answerQuestion(page, "I want to learn how to train my dog.");
    await answerQuestion(page, "Develop my own training skills.");
    await answerQuestion(page, "Not knowing how to train effectively.");
    await answerQuestion(page, "$500–$1,499.");
    await answerQuestion(page, "Within three months.");

    await expect(quizSection.getByRole("heading", { name: "Transformation Training" })).toBeVisible();
    await expect(quizSection.getByRole("link", { name: "See Program Details" })).toHaveAttribute("href", "/training#plan-ttp");
  });

  test("under $500 learning path recommends Individual Private Training", async ({ page }) => {
    await page.goto("/find-my-dogs-program");
    const quizSection = page.locator("#find-my-dogs-program");

    await answerQuestion(page, "I want to learn how to train my dog.");
    await answerQuestion(page, "Develop my own training skills.");
    await answerQuestion(page, "Not knowing how to train effectively.");
    await answerQuestion(page, "Under $500.");
    await answerQuestion(page, "I'm planning ahead.");

    await expect(quizSection.getByRole("heading", { name: "Individual Private Training" })).toBeVisible();
    await expect(quizSection.getByRole("link", { name: "See Program Details" })).toHaveAttribute("href", "/training#plan-private");
  });

  test("future puppy answers recommend Find My Puppy", async ({ page }) => {
    await page.goto("/find-my-dogs-program");
    const quizSection = page.locator("#find-my-dogs-program");

    await answerQuestion(page, "I'm looking for a future puppy.");
    await answerQuestion(page, "Bring home a professionally selected and trained puppy.");
    await answerQuestion(page, "Finding the right puppy or breeder.");
    await answerQuestion(page, "$4,000 or more.");
    await answerQuestion(page, "I'm planning ahead.");

    await expect(quizSection.getByRole("heading", { name: "Find My Puppy" })).toBeVisible();
    await expect(quizSection.getByRole("link", { name: "Apply for Find My Puppy" })).toBeVisible();
  });

  test("behavioral concerns route to consultation before a definitive recommendation", async ({ page }) => {
    await page.goto("/find-my-dogs-program");
    const quizSection = page.locator("#find-my-dogs-program");

    await answerQuestion(page, "My dog needs professional training.");
    await answerQuestion(page, "Improve obedience or behavior.");
    await answerQuestion(page, "Addressing a specific behavioral concern.");
    await answerQuestion(page, "$1,500–$3,999.");
    await answerQuestion(page, "As soon as possible.");

    await expect(quizSection.getByText("Start with a consultation:")).toBeVisible();
    await expect(quizSection.getByRole("heading", { name: "Professional consultation" })).toBeVisible();
    await expect(
      quizSection.getByText("A specific behavioral concern needs a professional conversation before a definitive recommendation or booking.")
    ).toBeVisible();
  });
});
