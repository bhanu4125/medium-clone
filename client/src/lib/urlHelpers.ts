export function getArticleUrl(slug: string): string {
  return `/p/${encodeURIComponent(slug)}`;
}

export function getAuthorProfileUrl(username: string): string {
  const clean = username.replace(/^@/, '');
  return `/@${encodeURIComponent(clean)}`;
}

export function getPublicationUrl(slug: string): string {
  return `/pub/${encodeURIComponent(slug)}`;
}
