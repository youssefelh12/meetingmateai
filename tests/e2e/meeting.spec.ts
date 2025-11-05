import { test, expect } from "@playwright/test";

test("user can view meeting dashboard", async ({ page }) => {
  await page.goto("http://localhost:3000");
  await expect(page.getByText("Run smarter meetings with AI")).toBeVisible();
  await page.getByRole("link", { name: "Go to dashboard" }).click();
  await expect(page.getByText("Meetings")).toBeVisible();
});
