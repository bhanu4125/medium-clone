export function extractHtmlHeadings(html: string): string[] {
  const matches = html.matchAll(/<h[12][^>]*>(.*?)<\/h[12]>/gi);
  return Array.from(matches, (m) => (m[1] ?? '').replace(/<[^>]*>/g, '').trim()).filter(Boolean);
}
