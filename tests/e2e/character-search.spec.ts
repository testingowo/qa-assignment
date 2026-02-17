import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/search.page";
import { mockSwapiSearch } from "../utils/api-mock";
import {
  singleCharacterResponse,
  multipleCharactersResponse,
  characterNotFoundResponse,
} from "../fixtures/swapi-responses";

test.describe("Character Search", () => {
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new SearchPage(page);
  });

  test("should display character properties for a valid search", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: singleCharacterResponse });
    await searchPage.goto();
    await searchPage.searchForCharacter("Obi");

    await searchPage.expectCharacterDetails({
      name: "Obi-Wan Kenobi",
      gender: "male",
      birthYear: "57BBY",
      eyeColor: "blue-gray",
      skinColor: "fair",
    });
  });

  test("should show all four required properties (Gender, Birth year, Eye color, Skin color)", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: singleCharacterResponse });
    await searchPage.goto();
    await searchPage.searchForCharacter("Obi");

    const card = searchPage.characterCards.first();
    await expect(card).toContainText("Gender:");
    await expect(card).toContainText("Birth year:");
    await expect(card).toContainText("Eye color:");
    await expect(card).toContainText("Skin color:");
  });

  test('should display "Not found" for an invalid character', async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: characterNotFoundResponse });
    await searchPage.goto();
    await searchPage.searchForCharacter("InvalidXYZ");

    await searchPage.expectNotFound();
  });

  test("should display multiple results for partial match", async ({ page }) => {
    await mockSwapiSearch(page, "people", { body: multipleCharactersResponse });
    await searchPage.goto();
    await searchPage.searchForCharacter("Lu");

    await searchPage.expectCharacterCount(3);

    await searchPage.expectCharacterDetails({
      name: "Luke Skywalker",
      gender: "male",
      birthYear: "19BBY",
      eyeColor: "blue",
      skinColor: "fair",
    });

    await searchPage.expectCharacterDetails({
      name: "Leia Organa",
      gender: "female",
      birthYear: "19BBY",
      eyeColor: "brown",
      skinColor: "light",
    });
  });
});