import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/search.page";
import { mockSwapiSearch } from "../utils/api-mock";
import {
  singlePlanetResponse,
  multiplePlanetsResponse,
  planetNotFoundResponse,
} from "../fixtures/swapi-responses";

test.describe("Planet Search", () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test("should display planet properties for a valid search", async ({ page }) => {
    await mockSwapiSearch(page, "planets", { body: singlePlanetResponse });
    await searchPage.goto();
    await searchPage.searchForPlanet("Tatooine");

    await searchPage.expectPlanetDetails({
      name: "Tatooine",
      population: "200000",
      climate: "arid",
      gravity: "1 standard",
    });
  });

  test("should show all three required properties (Population, Climate, Gravity)", async ({ page }) => {
    await mockSwapiSearch(page, "planets", { body: singlePlanetResponse });
    await searchPage.goto();
    await searchPage.searchForPlanet("Tatooine");

    const card = searchPage.planetCards.first();
    await expect(card).toContainText("Population:");
    await expect(card).toContainText("Climate:");
    await expect(card).toContainText("Gravity:");
  });

  test('should display "Not found" for an invalid planet', async ({ page }) => {
    await mockSwapiSearch(page, "planets", { body: planetNotFoundResponse });
    await searchPage.goto();
    await searchPage.searchForPlanet("InvalidPlanetXYZ");

    await searchPage.expectNotFound();
  });

  test("should display multiple results for partial match", async ({ page }) => {
    await mockSwapiSearch(page, "planets", { body: multiplePlanetsResponse });
    await searchPage.goto();
    await searchPage.searchForPlanet("ta");

    await searchPage.expectPlanetCount(2);

    await searchPage.expectPlanetDetails({
      name: "Tatooine",
      population: "200000",
      climate: "arid",
      gravity: "1 standard",
    });

    await searchPage.expectPlanetDetails({
      name: "Naboo",
      population: "4500000000",
      climate: "temperate",
      gravity: "1 standard",
    });
  });
});