//Mock fixtures for Swapi

export const singleCharacterResponse = {
  message: "ok",
  result: [
    {
      uid: "10",
      description: "A person within the Star Wars universe",
      properties: {
        name: "Obi-Wan Kenobi",
        gender: "male",
        birth_year: "57BBY",
        eye_color: "blue-gray",
        skin_color: "fair",
        height: "182",
        mass: "77",
        hair_color: "auburn, white",
      },
    },
  ],
};

export const multipleCharactersResponse = {
  message: "ok",
  result: [
    {
      uid: "1",
      description: "A person within the Star Wars universe",
      properties: {
        name: "Luke Skywalker",
        gender: "male",
        birth_year: "19BBY",
        eye_color: "blue",
        skin_color: "fair",
      },
    },
    {
      uid: "5",
      description: "A person within the Star Wars universe",
      properties: {
        name: "Leia Organa",
        gender: "female",
        birth_year: "19BBY",
        eye_color: "brown",
        skin_color: "light",
      },
    },
    {
      uid: "25",
      description: "A person within the Star Wars universe",
      properties: {
        name: "Luminara Unduli",
        gender: "female",
        birth_year: "58BBY",
        eye_color: "blue",
        skin_color: "yellow",
      },
    },
  ],
};

export const characterNotFoundResponse = {
  message: "ok",
  result: [],
};


export const singlePlanetResponse = {
  message: "ok",
  result: [
    {
      uid: "1",
      description: "A planet within the Star Wars universe",
      properties: {
        name: "Tatooine",
        population: "200000",
        climate: "arid",
        gravity: "1 standard",
        diameter: "10465",
        terrain: "desert",
      },
    },
  ],
};

export const multiplePlanetsResponse = {
  message: "ok",
  result: [
    {
      uid: "1",
      description: "A planet within the Star Wars universe",
      properties: {
        name: "Tatooine",
        population: "200000",
        climate: "arid",
        gravity: "1 standard",
      },
    },
    {
      uid: "8",
      description: "A planet within the Star Wars universe",
      properties: {
        name: "Naboo",
        population: "4500000000",
        climate: "temperate",
        gravity: "1 standard",
      },
    },
  ],
};

export const planetNotFoundResponse = {
  message: "ok",
  result: [],
};