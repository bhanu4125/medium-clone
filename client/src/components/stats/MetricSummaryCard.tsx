'use client';

interface MetricSummaryCardProps {
  label: string;
  value: string | number;
  highlight?: boolean;
}

export function MetricSummaryCard({
  label,
  value,
  highlight = false,
}: MetricSummaryCardProps) {
  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>
      <p
        className={`mt-1 font-serif text-3xl font-bold ${highlight ? 'text-[#FFC017]' : 'text-[var(--text-primary)]'}`}
      >
        {value}
      </p>
    </div>
  );
}
