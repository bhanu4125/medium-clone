export function countWordsFromHtml(html: string): number {
  const plain = html.replace(/<[^>]*>/g, ' ').trim();
  if (!plain) return 0;
  return plain.split(/\s+/).filter(Boolean).length;
}
