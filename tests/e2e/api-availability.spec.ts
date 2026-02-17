import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/search.page";
import {
  mockSwapiNetworkFailure,
  mockSwapiServerError,
  mockSwapiSearch,
} from "../utils/api-mock";
import { singleCharacterResponse } from "../fixtures/swapi-responses";

test.describe("API Availaibility", () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test("should handle network failure without crashing", async ({ page }) => {
    await mockSwapiNetworkFailure(page);
    await searchPage.goto();
    await searchPage.searchForCharacter("Obi");

    await expect(searchPage.queryInput).toBeVisible();
    await expect(searchPage.searchButton).toBeEnabled();
  });

  test("should handle HTTP 500 server error without crashing", async ({ page }) => {
    await mockSwapiServerError(page);
    await searchPage.goto();
    await searchPage.searchForCharacter("Obi");

    await expect(searchPage.queryInput).toBeVisible();
    await expect(searchPage.searchButton).toBeEnabled();
  });

  test("should show loading indicator during slow response", async ({ page }) => {
    await mockSwapiSearch(page, "people", {
      body: singleCharacterResponse,
      delay: 2000,
    });
    await searchPage.goto();
    await searchPage.searchForCharacter("Obi");

    await searchPage.expectLoading();

    await searchPage.expectCharacterCount(1);
  });
});