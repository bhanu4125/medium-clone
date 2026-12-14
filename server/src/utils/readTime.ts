const WORDS_PER_MINUTE = 225;

export function calculateReadTimeMins(content: string): number {
  const trimmed = content.trim();
  if (!trimmed) {
    return 1;
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

