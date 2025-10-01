export function buildGreeting(name) {
    const trimmed = name.trim();
    const friendlyName = trimmed.length > 0 ? trimmed : "friend";
    return `Hello, ${friendlyName}!`;
}
//# sourceMappingURL=greeting.js.map