import { expect, Locator, Page } from "@playwright/test";

export class HomePage {
  private readonly page: Page;
  private readonly url = "https://tredgate.com/eshop/";
  private readonly logo: Locator;
  private readonly cartButton: Locator;
  private readonly searchInput: Locator;
  private readonly featuredHeader: Locator;
  private readonly informationHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator("#logo img");
    this.cartButton = page.locator("#cart button");
    this.searchInput = page.locator('input[name="search"]');
    this.featuredHeader = page.locator("#content h3");
    this.informationHeader = page.locator(
      "footer .col-sm-3:first-child h5",
    );
  }

  async open(): Promise<this> {
    await this.page.goto(this.url);
    return this;
  }

  async assertLogoVisibility() {
    await expect(this.logo, "Logo is Visible").toBeVisible();
    return this;
  }

  async assertCartButtonVisibility() {
    await expect(this.cartButton, "Cart Button is Visible").toBeVisible();
    return this;
  }

  async assertSearchPlaceholder(placeholder: string) {
    await expect(this.searchInput, "Search Input has Placeholder").toHaveAttribute(
      "placeholder",
      placeholder,
    );
    return this;
  }

  async assertFeaturedHeader(headerText: string) {
    await expect(this.featuredHeader, "Featured Header has Text").toHaveText(
      headerText,
    );
    return this;
  }

  async assertInformationHeader(headerText: string) {
    await expect(this.informationHeader, "Information Header has Text").toHaveText(
      headerText,
    );
    return this;
  }
}