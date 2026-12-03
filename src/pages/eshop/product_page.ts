import { Locator, Page } from "@playwright/test";

export class ProductPage {
  readonly wishlistButton: Locator;
  readonly compareButton: Locator;
  readonly productHeader: Locator;
  readonly brand: Locator;
  readonly productCode: Locator;
  readonly availability: Locator;
  readonly price: Locator;
  readonly exTax: Locator;
  readonly quantityLabel: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly successMessage: Locator;
  readonly cartTotal: Locator;

  constructor(page: Page) {
    this.wishlistButton = page.locator(
      '#content .col-sm-4 button[onclick="wishlist.add(\'40\');"]',
    );
    this.compareButton = page.locator(
      '#content .col-sm-4 button[onclick="compare.add(\'40\');"]',
    );
    this.productHeader = page.locator("#content h1");
    this.brand = page.locator(
      "#content .col-sm-4 ul.list-unstyled li",
    ).filter({ hasText: "Brand:" });
    this.productCode = page.locator(
      "#content .col-sm-4 ul.list-unstyled li",
    ).filter({ hasText: "Product Code:" });
    this.availability = page.locator(
      "#content .col-sm-4 ul.list-unstyled li",
    ).filter({ hasText: "Availability:" });
    this.price = page.locator("#content .col-sm-4 h2");
    this.exTax = page.locator(
      "#content .col-sm-4 ul.list-unstyled li",
    ).filter({ hasText: "Ex Tax:" });
    this.quantityLabel = page.locator(
      'label[for="input-quantity"]',
    );
    this.quantityInput = page.locator("#input-quantity");
    this.addToCartButton = page.locator("#button-cart");
    this.successMessage = page.locator(".alert-success");
    this.cartTotal = page.locator("#cart-total");
  }

  async clickAddToCart() {
    await this.addToCartButton.click();
    return this;
  }
}