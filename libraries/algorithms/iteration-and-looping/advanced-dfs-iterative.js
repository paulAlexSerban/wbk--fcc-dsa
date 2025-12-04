// --- Advanced Example: Depth-First Search (DFS) on a Graph (iterative) ---
// Concept: Iterative implementation of DFS using a stack. Demonstrates looping over neighbors and stack manipulation.

function dfsIterative(graph, startNode) {
    let visited = new Set();
    let stack = [startNode];
    let result = [];

    while (stack.length > 0) {
        let node = stack.pop();

        if (!visited.has(node)) {
            visited.add(node);
            result.push(node);

            if (graph[node]) {
                for (let i = graph[node].length - 1; i >= 0; i--) {
                    if (!visited.has(graph[node][i])) {
                        stack.push(graph[node][i]);
                    }
                }
            }
        }
    }
    return result;
}
// Example graph:
// const graph = {
//     A: ['B', 'C'],
//     B: ['D', 'E'],
//     C: ['F'],
//     D: [],
//     E: ['F'],
//     F: []
// };
// console.log("Advanced - DFS starting from A:", dfsIterative(graph, 'A')); // Expected: [ 'A', 'C', 'F', 'B', 'E', 'D' ] or similar depending on neighbor order

// For demonstration purposes, you might want to export this:
// export { dfsIterative };
