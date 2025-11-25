// --- Original Project Example (RPG Creature Search App) ---
// This is kept for context from the initial project analysis.

function fetchCreatureDataProject(query) {
  const MOCK_API_URL = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${query.toLowerCase()}`;

  return fetch(MOCK_API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Creature not found");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Project - Fetched creature data:", data);
      return data;
    })
    .catch((error) => {
      console.error("Project - Search error:", error.message);
      throw error;
    });
}
// Example usage:
// fetchCreatureDataProject("pyrolynnx");
// fetchCreatureDataProject("nonexistent");

// For demonstration purposes, you might want to export this:
// export { fetchCreatureDataProject };
