import { expect, test } from "@playwright/test";

test("ATS Product Challenge", async ({ page }) => {
  await page.goto(
    "https://automationteststore.com/index.php?rt=product/product&product_id=51",
  );

  const productPrice = page.locator(".productfilneprice");
  const quantityInput = page.locator("#product_quantity");
  const availability = page.locator("ul.productinfo li").first();

  await expect(productPrice, "Product Price is Visible").toBeVisible();

  await expect(quantityInput, "Product Quantity has Value 1").toHaveValue("1");

  await expect(availability, "Product is In Stock").toContainText("In Stock");
});

