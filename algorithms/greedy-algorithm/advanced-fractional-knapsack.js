// --- Advanced Example: Fractional Knapsack Problem ---
// Concept: Maximize value within a weight capacity by taking fractions of items if necessary.

function fractionalKnapsack(capacity, items) {
    // Calculate value-to-weight ratio and sort items by this ratio in descending order
    items.forEach(item => item.ratio = item.value / item.weight);
    items.sort((a, b) => b.ratio - a.ratio);

    let totalValue = 0;
    let currentWeight = 0;
    let knapsack = [];

    for (let item of items) {
        if (currentWeight + item.weight <= capacity) {
            currentWeight += item.weight;
            totalValue += item.value;
            knapsack.push({ item: item.name, quantity: 1 });
        } else {
            let remainingCapacity = capacity - currentWeight;
            let fraction = remainingCapacity / item.weight;
            currentWeight += remainingCapacity;
            totalValue += item.value * fraction;
            knapsack.push({ item: item.name, quantity: fraction });
            break; // Knapsack is full
        }
    }
    return { totalValue: parseFloat(totalValue.toFixed(2)), knapsack };
}

// Example items: [{name: "A", weight: 10, value: 60}, {name: "B", weight: 20, value: 100}, {name: "C", weight: 30, value: 120}]
// let items = [{name: "A", weight: 10, value: 60}, {name: "B", weight: 20, value: 100}, {name: "C", weight: 30, value: 120}];
// let capacity = 50;
// console.log("Advanced - Fractional Knapsack (capacity 50):", fractionalKnapsack(capacity, items));
// Expected: { totalValue: 240, knapsack: [ { item: "A", quantity: 1 }, { item: "B", quantity: 1 }, { item: "C", quantity: 0.6666666666666666 } ] }

// For demonstration purposes, you might want to export this:
// export { fractionalKnapsack };
