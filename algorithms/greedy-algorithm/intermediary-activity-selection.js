// --- Intermediary Example: Activity Selection Problem ---
// Concept: Given a set of activities with start and finish times, select the maximum number of non-overlapping activities.

function activitySelection(activities) {
    // Sort activities by finish time
    activities.sort((a, b) => a.finish - b.finish);

    let selectedActivities = [];
    if (activities.length > 0) {
        selectedActivities.push(activities[0]);
        let lastFinishTime = activities[0].finish;

        for (let i = 1; i < activities.length; i++) {
            if (activities[i].start >= lastFinishTime) {
                selectedActivities.push(activities[i]);
                lastFinishTime = activities[i].finish;
            }
        }
    }
    return selectedActivities;
}

// Example activities: [{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 0, finish: 6}, {start: 5, finish: 7}, {start: 8, finish: 9}, {start: 5, finish: 9}]
// let activities = [{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 0, finish: 6}, {start: 5, finish: 7}, {start: 8, finish: 9}, {start: 5, finish: 9}];
// console.log("Intermediary - Selected activities:", activitySelection(activities));
// Expected: [{start: 1, finish: 2}, {start: 3, finish: 4}, {start: 5, finish: 7}, {start: 8, finish: 9}]

// For demonstration purposes, you might want to export this:
// export { activitySelection };
