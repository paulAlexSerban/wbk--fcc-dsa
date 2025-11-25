// Project Example (RPG Creature Search App):
// The `rpg-creature-search-app-project` uses `fetch` to retrieve creature data
// from an external API. The `fetch` call returns a Promise, which is then handled
// using `.then()` to process the successful response (parse JSON, display data)
// and `.catch()` to handle any errors during the network request or data processing.

function fetchCreatureData(query) {
  // In a real application, replace this with the actual API endpoint
  // For demonstration, we'll simulate an API call
  const MOCK_API_URL = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${query.toLowerCase()}`;

  return fetch(MOCK_API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Creature not found");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Fetched creature data:", data);
      return data;
    })
    .catch((error) => {
      console.error("Search error:", error);
      throw error; // Re-throw to propagate the error
    });
}

// Example usage:
// fetchCreatureData("pyrolynnx")
//   .then(creature => console.log("Displaying creature:", creature.name))
//   .catch(error => console.log("Failed to fetch creature."));

// fetchCreatureData("nonexistent")
//   .catch(error => console.log("Caught error for 'nonexistent' creature: " + error.message));
