import { test, expect } from "@playwright/test";

test("e2e: formatar, copiar e limpar", async ({ page }) => {
  await page.goto("/");

  await page.selectOption("#languageSelect", "javascript");
  await page.fill("#inputCode", "function x(){console.log(1);}");
  await page.click("#btnFormat");

  const output = page.locator("#outputCode");
  await expect(output).toHaveValue(/function x\(\)/);

  await expect(page.locator("#btnCopy")).toBeEnabled();
  await page.click("#btnClear");
  await expect(page.locator("#inputCode")).toHaveValue("");
  await expect(page.locator("#outputCode")).toHaveValue("");
});
