'use client';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">{title}</h2>
      {subtitle ? (
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{subtitle}</p>
      ) : null}
    </div>
  );
}
