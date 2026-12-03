import { test, expect } from "@playwright/test";

test("shop flow: choose color, add to cart, open drawer, change qty, checkout", async ({
  page,
}) => {
  await page.goto("/shop/orox");

  // Select Ember color
  await page.getByRole("button", { name: "Ember" }).click();
  await expect(page.getByText("Colour Ember")).toBeVisible();

  // Add to cart
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.locator("#cartb")).toContainText("1");

  // Open cart drawer
  await page.locator("#cartb").click();
  const dialog = page.getByRole("dialog", { name: "Cart" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Ember");

  // Increase quantity inside drawer
  await dialog.getByRole("button", { name: "More" }).click();
  await expect(dialog).toContainText("$198");

  // Trigger checkout (preview mode shows friendly toast when STRIPE_SECRET_KEY is unset)
  await dialog.getByRole("button", { name: "Checkout" }).click();
  await expect(page.locator('[role="status"]').last()).toContainText(
    "Checkout is in preview mode"
  );
});
