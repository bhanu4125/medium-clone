export function truncateText(input: string, maxLength = 140): string {
  const clean = input.trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const boundary = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${boundary.trimEnd()}…`;
}
