# Asynchronous Programming (Fetch API, Promises) - Exercises

This section provides various examples and exercises to understand Asynchronous Programming using the Fetch API and Promises, ranging from basic to advanced.

---

### Basic Exercise: Simple Fetch and Log

**Concept:** Making a basic `GET` request to a public API and logging the received JSON data to the console. This introduces the `fetch` function and basic `.then()` handling.

**Exercise Example:**
Write a function `fetchPost(postId)` that uses `fetch` to retrieve a single post from `https://jsonplaceholder.typicode.com/posts/{postId}`. Log the `title` of the fetched post to the console. Handle any network errors gracefully.

---

### Intermediary Exercise: Chaining Fetches and Error Handling

**Concept:** Performing a sequence of related asynchronous operations, where the output of one `fetch` call is used as input for the next. This also emphasizes robust error handling for each step in the chain.

**Exercise Example:**
Write a function `fetchUserDetails(userId)` that first fetches user details from `https://jsonplaceholder.typicode.com/users/{userId}`. After successfully getting the user, use their ID to fetch their corresponding albums from `https://jsonplaceholder.typicode.com/albums?userId={userId}`. Finally, log the user's `name` and the `number of albums` they have. Ensure errors are caught and logged appropriately at each step.

---

### Advanced Exercise: Concurrent Requests with `async/await` and `Promise.all`

**Concept:** Utilizing modern `async/await` syntax for cleaner asynchronous code, combined with `Promise.all` to efficiently send multiple independent requests concurrently and wait for all of them to complete.

**Exercise Example:**
Create an `async` function `fetchWeatherData(cities)` that takes an array of city names (e.g., `['London', 'Paris', 'Tokyo']`). For each city, fetch weather data from a mock API endpoint (e.g., `https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q={city}`). Use `Promise.all` to fetch data for all cities concurrently. Log the current temperature for each city. Handle potential network errors and cases where a city's data cannot be retrieved without stopping other requests. (Note: You may need a free API key from a weather service like WeatherAPI.com for a real implementation, or mock the API responses).

---

### Original Project Example:

This example provides context from the Free Code Camp project where Asynchronous Programming was applied.

#### Project Example (RPG Creature Search App - Fetching Creature Data):

**Concept:** Making an API call to an external service to fetch specific data (creature details) and handling the response and potential errors using Promises (`.then()`, `.catch()`).

**Code Reference:** See the `fetchCreatureDataProject` function in `index.js`.

**Original Exercise Example:**
Write a JavaScript function that fetches a list of public repositories for a given GitHub username using the GitHub API (`https://api.github.com/users/{username}/repos`). Display the names of the repositories on a webpage. Handle potential network errors and cases where the user does not exist.