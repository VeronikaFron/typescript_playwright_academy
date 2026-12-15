import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { UserApi } from "../../src/api/tegb/user_api.ts";

test.skip("Bonus Homework: Bank Account Balance", async ({ request, page }) => {
  const userApi = new UserApi(request);

  const username =
    faker.internet.username() + faker.number.int({ max: 1_000_000 });
  const password = faker.internet.password();
  const email = faker.internet.exampleEmail();
  const deposit = 750;

  // * Register user via API
  const registerResponse = await userApi.registerUser(
    username,
    password,
    email,
  );

  const registerResponseBody = await registerResponse.json();
  const userId = registerResponseBody.userId;

  // * Login via API
  const loginResponse = await userApi.loginUser(username, password);
  const loginResponseBody = await loginResponse.json();
  const accessToken = loginResponseBody.access_token;

  // * Create bank account via API
  const accountResponse = await request.post(
    "http://localhost:3000/accounts",
    {
      headers: {
        "Content-Type": "application/json",
        authorization: "Bearer " + accessToken,
      },
      data: {
        userId: userId,
        accountType: "checking",
        transactionLimits: {
          dailyLimit: 1000,
          monthlyLimit: 5000,
        },
        deposit: deposit,
        createdAt: "2023-05-07T12:00:00.000Z",
      },
    },
  );

  expect(
    accountResponse.ok(),
    "Bank account is created successfully",
  ).toBeTruthy();

  // * Set access token cookie
  await page.context().addCookies([
    {
      name: "access_token",
      value: accessToken,
      path: "/",
      domain: "localhost",
    },
  ]);

  // * Open application
  await page.goto("http://localhost:3001/app");

  // * Open Accounts
  await page.locator('[data-testid="accounts_section_link"]').click();

  await expect(
    page.locator('[data-testid="loader"]'),
    "Wait for loader to vanish",
  ).toBeHidden();

  // * Check account balance
  await expect(
    page.locator('[data-testid="account_balance"]'),
    "Account balance contains the initial deposit",
  ).toContainText(deposit.toString());
});