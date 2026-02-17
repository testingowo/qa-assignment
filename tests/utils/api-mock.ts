import { Page } from "@playwright/test";

const SWAPI_BASE_URL = "https://swapi.tech/api";

interface MockOptions {
  status?: number;
  body: unknown;
  delay?: number;
}

/**
 * Intercepts SWAPI search requests for a specific resource type.
 * Uses Playwright's route API to mock at the network level.
 */
export async function mockSwapiSearch(
  page: Page,
  resourceType: "people" | "planets",
  response: MockOptions
): Promise<void> {
  await page.route(
    `${SWAPI_BASE_URL}/${resourceType}/**`,
    async (route) => {
      if (response.delay) {
        await new Promise((r) => setTimeout(r, response.delay));
      }
      await route.fulfill({
        status: response.status ?? 200,
        contentType: "application/json",
        body: JSON.stringify(response.body),
      });
    }
  );
}

/**
 * Intercepts ALL SWAPI requests (catch-all).
 */
export async function mockAllSwapiRequests(
  page: Page,
  response: MockOptions
): Promise<void> {
  await page.route(`${SWAPI_BASE_URL}/**`, async (route) => {
    if (response.delay) {
      await new Promise((r) => setTimeout(r, response.delay));
    }
    await route.fulfill({
      status: response.status ?? 200,
      contentType: "application/json",
      body: JSON.stringify(response.body),
    });
  });
}

export async function mockSwapiNetworkFailure(page: Page): Promise<void> {
  await page.route(`${SWAPI_BASE_URL}/**`, (route) =>
    route.abort("connectionrefused")
  );
}

export async function mockSwapiServerError(page: Page): Promise<void> {
  await page.route(`${SWAPI_BASE_URL}/**`, (route) =>
    route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({ message: "Internal Server Error" }),
    })
  );
}