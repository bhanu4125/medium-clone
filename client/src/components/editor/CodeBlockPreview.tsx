'use client';

interface CodeBlockPreviewProps {
  code: string;
  language?: string;
}

export function CodeBlockPreview({ code, language = 'typescript' }: CodeBlockPreviewProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
      <div className="border-b border-[var(--border-hairline)] px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        {language}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
