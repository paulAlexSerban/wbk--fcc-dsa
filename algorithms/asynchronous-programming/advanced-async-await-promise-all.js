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

// For demonstration purposes, you might want to export this:
// export { fetchMultipleResourcesAdvanced };
