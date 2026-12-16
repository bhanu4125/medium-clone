'use client';

interface TocHeading {
  id: string;
  text: string;
}

interface TableOfContentsProps {
  headings: TocHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        In this story
      </p>
      <ul className="mt-2.5 space-y-1.5 text-xs">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
