import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/search.page";
import { mockSwapiSearch } from "../utils/api-mock";
import {
  singleCharacterResponse,
  singlePlanetResponse,
} from "../fixtures/swapi-responses";

test.describe("Search Form Interactions", () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test("should search by clicking the Search button", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: singleCharacterResponse });
    await searchPage.goto();
    await searchPage.selectPeople();
    await searchPage.fillQuery("Obi");
    await searchPage.clickSearch();

    await searchPage.expectCharacterCount(1);
  });

  test("should search by pressing Enter in the input field", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: singleCharacterResponse });
    await searchPage.goto();
    await searchPage.selectPeople();
    await searchPage.fillQuery("Obi");
    await searchPage.pressEnter();

    await searchPage.expectCharacterCount(1);
  });

  test("should clear previous results when searching with empty input", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: singleCharacterResponse });
    await searchPage.goto();
    await searchPage.searchForCharacter("Obi");
    await searchPage.expectCharacterCount(1);

    await searchPage.clearSearchAndSubmit();
    await searchPage.expectNoResults();
  });

  test("should default to People search type on load", async ({ page }) => {
    await searchPage.goto();

    await expect(searchPage.peopleRadio).toBeChecked();
    await expect(searchPage.planetsRadio).not.toBeChecked();
  });

  test("should switch between People and Planets", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: singleCharacterResponse });
    await mockSwapiSearch(page, "planets", { body: singlePlanetResponse });
    await searchPage.goto();

    await searchPage.searchForCharacter("Obi");
    await searchPage.expectCharacterCount(1);
    await expect(searchPage.planetCards).toHaveCount(0);

    await searchPage.searchForPlanet("Tatooine");
    await searchPage.expectPlanetCount(1);
    await expect(searchPage.characterCards).toHaveCount(0);
  });

  test("should not perform search with empty query (validation)", async ({ page }) => {
    await searchPage.goto();
    await searchPage.clickSearch();

    await expect(searchPage.characterCards).toHaveCount(0);
    await expect(searchPage.planetCards).toHaveCount(0);
    await expect(searchPage.notFoundMessage).not.toBeVisible();
  });

  test("should reflect search params in URL", async ({ page }) => {
    await mockSwapiSearch(page, "planets", { body: singlePlanetResponse });
    await searchPage.goto();
    await searchPage.searchForPlanet("Tatooine");

    await expect(page).toHaveURL(/searchType=planets/);
    await expect(page).toHaveURL(/query=Tatooine/);
  });

  test("should display the page heading", async ({ page }) => {
    await searchPage.goto();
    await expect(searchPage.heading).toHaveText("The Star Wars Search");
  });
});