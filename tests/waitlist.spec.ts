import { test, expect } from "@playwright/test";

test("waitlist flow works end-to-end and handles duplicate email", async ({
  page,
}) => {
  const uniqueEmail = `smoke-${Date.now()}@example.com`;
  await page.goto("/waitlist");

  await page.fill("#waitlist-name", "Smoke Tester");
  await page.fill("#waitlist-email", uniqueEmail);
  await page.fill("#waitlist-country", "United States");
  await page.selectOption("#waitlist-usecase", "desk-buddy");
  await page.click('button[type="submit"]');

  await expect(page.locator('[role="status"]')).toContainText(
    "You're on the list!"
  );

  // Submitting same email again triggers duplicate-email handling
  await page.fill("#waitlist-name", "Smoke Tester");
  await page.fill("#waitlist-email", uniqueEmail);
  await page.click('button[type="submit"]');

  await expect(page.locator('[role="status"]')).toContainText(
    "already on the ORoX waitlist"
  );
});
