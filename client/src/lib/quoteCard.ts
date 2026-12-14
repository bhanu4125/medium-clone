export function buildQuoteCardSvg(quote: string, authorName: string, storyTitle: string): string {
  const escapedQuote = quote
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .slice(0, 240);
  const escapedAuthor = authorName.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const escapedTitle = storyTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
  <rect width="800" height="420" fill="#121212" rx="16" />
  <rect x="24" y="24" width="752" height="372" fill="#191919" stroke="#242424" rx="12" />
  <text x="56" y="80" fill="#FFC017" font-family="Georgia, serif" font-size="36">“</text>
  <foreignObject x="56" y="92" width="688" height="200">
    <div xmlns="http://www.w3.org/1999/xhtml" style="color:#E6E6E6;font-family:Georgia,serif;font-size:24px;line-height:1.45;">
      ${escapedQuote}
    </div>
  </foreignObject>
  <text x="56" y="340" fill="#E6E6E6" font-family="sans-serif" font-size="16" font-weight="bold">${escapedAuthor}</text>
  <text x="56" y="366" fill="#A8A8A8" font-family="sans-serif" font-size="13">${escapedTitle}</text>
</svg>`;
}

