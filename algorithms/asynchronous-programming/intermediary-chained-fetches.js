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

// For demonstration purposes, you might want to export this:
// export { fetchUserAndPostsIntermediary };
