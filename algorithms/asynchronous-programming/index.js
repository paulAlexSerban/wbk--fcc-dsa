// --- Basic Example: Simple Fetch Request ---
// Concept: A straightforward `fetch` call to retrieve data from a public API, demonstrating `.then()` for success.

function fetchUserDataBasic(userId) {
    const URL = `https://jsonplaceholder.typicode.com/users/${userId}`;
    return fetch(URL)
        .then(response => response.json())
        .then(data => {
            console.log(`Basic - Fetched user ${userId}:`, data.name);
            return data;
        })
        .catch(error => console.error(`Basic - Error fetching user ${userId}:`, error));
}
// Example usage:
// fetchUserDataBasic(1); // Fetches user with ID 1
// fetchUserDataBasic(999); // Will likely catch an error in console


// --- Intermediary Example: Chaining Promises with Error Handling ---
// Concept: Demonstrates sequencing multiple asynchronous operations and robust error handling using `.catch()`.

function fetchUserAndPostsIntermediary(userId) {
    const userURL = `https://jsonplaceholder.typicode.com/users/${userId}`;
    const postsURL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    return fetch(userURL)
        .then(response => {
            if (!response.ok) throw new Error(`User ${userId} not found`);
            return response.json();
        })
        .then(user => {
            console.log(`Intermediary - Found user: ${user.name}`);
            return fetch(postsURL)
                .then(response => {
                    if (!response.ok) throw new Error(`Posts for user ${userId} not found`);
                    return response.json();
                })
                .then(posts => {
                    console.log(`Intermediary - User ${user.name} has ${posts.length} posts.`);
                    return { user, posts };
                });
        })
        .catch(error => console.error(`Intermediary - Error fetching user or posts:`, error.message));
}
// Example usage:
// fetchUserAndPostsIntermediary(2);
// fetchUserAndPostsIntermediary(999); // Will catch an error


// --- Advanced Example: Using `async/await` with `Promise.all` ---
// Concept: Modern asynchronous JavaScript using `async/await` for cleaner syntax, combined with `Promise.all` for concurrent requests.

async function fetchMultipleResourcesAdvanced(resourceIds) {
    try {
        const fetchPromises = resourceIds.map(id =>
            fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
                .then(response => {
                    if (!response.ok) throw new Error(`Todo ${id} not found`);
                    return response.json();
                })
        );
        const todos = await Promise.all(fetchPromises);
        console.log("Advanced - Fetched todos concurrently:", todos.map(todo => todo.title));
        return todos;
    } catch (error) {
        console.error("Advanced - Error fetching multiple todos:", error.message);
        throw error;
    }
}
// Example usage:
// fetchMultipleResourcesAdvanced([1, 2, 3]);
// fetchMultipleResourcesAdvanced([1, 999, 3]); // Will catch an error due to 999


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