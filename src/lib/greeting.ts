export function buildGreeting(name: string): string {
  const trimmed = name.trim();
  const friendlyName = trimmed.length > 0 ? trimmed : "friend";
  return `Hello, ${friendlyName}!`;
}
