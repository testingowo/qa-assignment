import { type Locator, type Page, expect } from "@playwright/test";


export class SearchPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly queryInput: Locator;
  readonly searchButton: Locator;
  readonly peopleRadio: Locator;
  readonly planetsRadio: Locator;
  readonly loadingIndicator: Locator;
  readonly notFoundMessage: Locator;
  readonly characterCards: Locator;
  readonly planetCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator("h1");
    this.queryInput = page.locator("#query");
    this.searchButton = page.locator('button[type="submit"]');
    this.peopleRadio = page.locator("#people");
    this.planetsRadio = page.locator("#planets");
    this.loadingIndicator = page.getByText("Loading...");
    this.notFoundMessage = page.getByText("Not found.");
    this.characterCards = page.locator("app-character .card");
    this.planetCards = page.locator("app-planet .card");
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async selectPeople(): Promise<void> {
    await this.peopleRadio.check();
  }

  async selectPlanets(): Promise<void> {
    await this.planetsRadio.check();
  }

  async fillQuery(query: string): Promise<void> {
    await this.queryInput.clear();
    await this.queryInput.fill(query);
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
  }

  async pressEnter(): Promise<void> {
    await this.queryInput.press("Enter");
  }

  async searchForCharacter(name: string): Promise<void> {
    await this.selectPeople();
    await this.fillQuery(name);
    await this.clickSearch();
  }

  async searchForPlanet(name: string): Promise<void> {
    await this.selectPlanets();
    await this.fillQuery(name);
    await this.clickSearch();
  }

  async clearSearchAndSubmit(): Promise<void> {
    await this.queryInput.clear();
    await this.clickSearch();
  }

  async expectCharacterDetails(details: {
    name: string;
    gender: string;
    birthYear: string;
    eyeColor: string;
    skinColor: string;
  }): Promise<void> {
    const card = this.characterCards.filter({ hasText: details.name });
    await expect(card).toBeVisible();
    await expect(card).toContainText(details.gender);
    await expect(card).toContainText(details.birthYear);
    await expect(card).toContainText(details.eyeColor);
    await expect(card).toContainText(details.skinColor);
  }

  async expectPlanetDetails(details: {
    name: string;
    population: string;
    climate: string;
    gravity: string;
  }): Promise<void> {
    const card = this.planetCards.filter({ hasText: details.name });
    await expect(card).toBeVisible();
    await expect(card).toContainText(details.population);
    await expect(card).toContainText(details.climate);
    await expect(card).toContainText(details.gravity);
  }

  async expectNotFound(): Promise<void> {
    await expect(this.notFoundMessage).toBeVisible();
  }

  async expectNoResults(): Promise<void> {
    await expect(this.characterCards).toHaveCount(0);
    await expect(this.planetCards).toHaveCount(0);
    await expect(this.notFoundMessage).not.toBeVisible();
  }

  async expectCharacterCount(count: number): Promise<void> {
    await expect(this.characterCards).toHaveCount(count);
  }

  async expectPlanetCount(count: number): Promise<void> {
    await expect(this.planetCards).toHaveCount(count);
  }

  async expectLoading(): Promise<void> {
    await expect(this.loadingIndicator).toBeVisible();
  }
}