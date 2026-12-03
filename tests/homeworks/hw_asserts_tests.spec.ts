import { test } from "@playwright/test";
import { HomePage } from "../../src/pages/eshop/home_page.ts";

test.describe("Homework: Eshop Asserts", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test("Assert visibility", async () => {
    await homePage
      .assertLogoVisibility()
      .then((home) => home.assertCartButtonVisibility());
  });

  test("Assert search placeholder", async () => {
    await homePage.assertSearchPlaceholder("Search");
  });

  test("Assert header texts", async () => {
    await homePage
      .assertFeaturedHeader("Featured")
      .then((home) => home.assertInformationHeader("Information"));
  });
});