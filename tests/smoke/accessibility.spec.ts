import { test, expect } from "@playwright/test";

test("smoke a11y: landmarks e foco visível", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("header")).toHaveCount(1);
  await expect(page.locator("footer")).toHaveCount(1);

  const skipLink = page.locator(".skip-link");
  await expect(skipLink).toBeVisible();
  await skipLink.focus();
  await expect(skipLink).toBeFocused();

  const buttons = ["#btnFormat", "#btnCopy", "#btnClear"];
  for (const selector of buttons) {
    await expect(page.locator(selector)).toBeVisible();
  }

  await expect(page.locator("#statusMessage")).toHaveAttribute(
    "aria-live",
    "polite",
  );
});
