export function getCookieValue(
  cookies: Record<string, unknown> | undefined,
  name: string,
): string | null {
  const val = cookies?.[name];
  return typeof val === 'string' && val.length > 0 ? val : null;
}
