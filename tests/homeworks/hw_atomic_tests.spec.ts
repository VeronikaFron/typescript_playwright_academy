import { test, expect } from "@playwright/test";
import { ProductPage } from "../../src/pages/eshop/product_page.ts";

test.describe("Homework: Atomic Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      "https://tredgate.com/eshop/index.php?route=product/product&product_id=40",
    );
  });

  test("Product Structure Tests", async ({ page }) => {
    const productPage = new ProductPage(page);

    await test.step("Wishlist and Compare Buttons Tests", async () => {
      await expect
        .soft(productPage.wishlistButton, "Wishlist Button is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.compareButton, "Compare Button is Visible")
        .toBeVisible();
    });

    await test.step("Product Header Tests", async () => {
      await expect
        .soft(productPage.productHeader, "Product Header is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.productHeader, "Product Header has Text")
        .toHaveText("iPhone");
    });

    await test.step("Product Information Tests", async () => {
      await expect
        .soft(productPage.brand, "Brand is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.brand, "Brand has Text")
        .toHaveText("Brand: Apple");

      await expect
        .soft(productPage.productCode, "Product Code is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.productCode, "Product Code has Text")
        .toHaveText("Product Code: product 11");

      await expect
        .soft(productPage.availability, "Availability is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.availability, "Availability has Text")
        .toHaveText("Availability: In Stock");
    });

    await test.step("Price Tests", async () => {
      await expect
        .soft(productPage.price, "Price is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.price, "Price has Text")
        .toHaveText("$101.00");

      await expect
        .soft(productPage.exTax, "Ex Tax is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.exTax, "Ex Tax has Text")
        .toHaveText("Ex Tax: $101.00");
    });

    await test.step("Quantity Input Tests", async () => {
      await expect
        .soft(productPage.quantityLabel, "Quantity Label is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.quantityLabel, "Quantity Label has Text")
        .toHaveText("Qty");

      await expect
        .soft(productPage.quantityInput, "Quantity Input is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.quantityInput, "Quantity Input has Value")
        .toHaveValue("1");
    });

    await test.step("Add to Cart Button Tests", async () => {
      await expect
        .soft(productPage.addToCartButton, "Add to Cart Button is Visible")
        .toBeVisible();
      await expect
        .soft(productPage.addToCartButton, "Add to Cart Button has Text")
        .toHaveText("Add to Cart");
    });
  });

  test("Add to Cart Functionality Test", async ({ page }) => {
    const productPage = new ProductPage(page);

    await productPage.clickAddToCart();

    await expect
      .soft(productPage.successMessage, "Success Message is Visible")
      .toBeVisible();
    await expect
      .soft(productPage.successMessage, "Success Message contains Product Name")
      .toContainText("iPhone");
    await expect
      .soft(productPage.cartTotal, "Cart Total has Text")
      .toHaveText("1 item(s) - $101.00");
  });
});