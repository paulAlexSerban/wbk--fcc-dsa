// --- Advanced Example: Parsing Log Lines (Extracting structured data) ---
// Concept: Using regex with capturing groups to extract specific pieces of information from structured text, like log files.

function parseLogLineAdvanced(logLine) {
    // Example log format: [TIMESTAMP] [LEVEL] MESSAGE (KEY=VALUE, ...)
    const logRegex = /\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] \[(INFO|WARN|ERROR)\] (.+?)(?: \((.*)\))?/;
    const match = logLine.match(logRegex);

    if (match) {
        const [_, timestamp, level, message, detailsStr] = match;
        let details = {};
        if (detailsStr) {
            detailsStr.split(', ').forEach(pair => {
                const [key, value] = pair.split('=');
                details[key] = value;
            });
        }
        return { timestamp, level, message, details };
    }
    return null;
}
// Example log line:
// const line1 = "[2023-10-26 10:30:00] [INFO] User login successful (user=admin, ip=192.168.1.1)";
// const line2 = "[2023-10-26 10:31:05] [ERROR] Database connection failed";
// console.log("Advanced - Parse Log 1:", parseLogLineAdvanced(line1));
// console.log("Advanced - Parse Log 2:", parseLogLineAdvanced(line2));

// For demonstration purposes, you might want to export this:
// export { parseLogLineAdvanced };
