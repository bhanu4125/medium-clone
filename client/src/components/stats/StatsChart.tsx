'use client';

export interface DailyMetricPoint {
  date: string;
  views: number;
  reads: number;
}

interface StatsChartProps {
  data: DailyMetricPoint[];
}

export function StatsChart({ data }: StatsChartProps) {
  const maxVal = Math.max(1, ...data.map((d) => d.views));

  return (
    <div
      role="img"
      aria-label="Views and reads chart"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5"
    >
      <div className="mb-4 flex items-center gap-4 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#1A8917]" /> Views
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#FFC017]" /> Reads
        </span>
      </div>

      <svg viewBox="0 0 600 180" className="h-44 w-full overflow-visible">
        {data.map((point, idx) => {
          const slotW = 600 / Math.max(1, data.length);
          const barW = Math.max(8, slotW * 0.35);
          const x = idx * slotW + slotW * 0.15;
          const viewH = (point.views / maxVal) * 140;
          const readH = (point.reads / maxVal) * 140;
          return (
            <g key={point.date}>
              <rect
                x={x}
                y={150 - viewH}
                width={barW}
                height={viewH}
                rx={3}
                fill="#1A8917"
              />
              <rect
                x={x + barW + 2}
                y={150 - readH}
                width={barW}
                height={readH}
                rx={3}
                fill="#FFC017"
              />
              <text
                x={x + barW}
                y={170}
                textAnchor="middle"
                fill="currentColor"
                className="fill-[var(--text-muted)] text-[10px]"
              >
                {point.date.slice(5)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
