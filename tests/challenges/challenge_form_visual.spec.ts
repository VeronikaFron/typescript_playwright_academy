import { expect, test } from "@playwright/test";

test("Challenge: Filled Registration Form Visual Test", async ({ page }) => {
  await page.goto("https://tredgate.com/webtrain/registration.html");

  await page.getByLabel("Name:", { exact: true }).fill("Veronika Tester");
  await page.getByLabel("Email:", { exact: true }).fill("tester@example.com");
  await page.getByLabel("Phone:", { exact: true }).fill("123456789");

  await page.getByRole("radio", { name: "Email", exact: true }).check();

  await page.getByLabel("Password:", { exact: true }).fill("Test123!");
  await page.getByLabel("Confirm Password:").fill("Test123!");
  await page.getByLabel("Date of Birth:").fill("1990-01-01");
  await page.getByLabel("Gender:").selectOption({ label: "Female" });

  await expect(
    page.locator("#occupation"),
    "Occupation Input is Disabled",
  ).toBeDisabled();

  await page.getByLabel("Address:").fill("Prague, Czech Republic");

  await page.getByLabel("Sports", { exact: true }).check();
  await page.getByLabel("Music", { exact: true }).check();
  await page.getByLabel("Travel", { exact: true }).check();
  await page.getByLabel("Reading", { exact: true }).check();

  await page.locator('input[type="range"]').fill("8");

  await page.locator('input[type="file"]').setInputFiles({
    name: "test.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Visual test file"),
  });

  await page.getByLabel("Sign me up for the newsletter").check();

  await expect(
    page,
    "Filled Registration Form matches screenshot",
  ).toHaveScreenshot("registration_form.png", {
    fullPage: true,
  });
});