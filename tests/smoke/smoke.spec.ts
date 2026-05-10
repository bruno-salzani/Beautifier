import { test, expect } from "@playwright/test";

test("smoke: carrega e formata JSON", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("LimpaCódigo Online");

  await page.fill("#inputCode", '{"x":1}');
  await page.click("#btnFormat");
  await expect(page.locator("#outputCode")).toHaveValue(/\n/);
});
