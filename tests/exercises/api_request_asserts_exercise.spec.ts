// tests/learning/api/api_reusing_data.spec.ts

import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

test("Reusing Data Between API Calls", async ({ request }) => {
  const username =
    faker.internet.username() + "_" + faker.number.int({ max: 10_000_000 });
  const email = faker.internet.exampleEmail();

  await request.post(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/register",
    {
      data: {
        username,
        password: "123456",
        email: email,
      },
    },
  );
});