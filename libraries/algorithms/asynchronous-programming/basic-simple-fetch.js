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

// For demonstration purposes, you might want to export this:
// export { fetchUserDataBasic };
