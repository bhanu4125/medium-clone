'use client';

interface CoverImageInputProps {
  value: string;
  onChange: (url: string) => void;
}

export function CoverImageInput({ value, onChange }: CoverImageInputProps) {
  return (
    <div className="space-y-2">
      <label className="block text-xs text-[var(--text-secondary)]">
        Cover image URL
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://images.unsplash.com/..."
          className="mt-1 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs focus:outline-none"
        />
      </label>
      {value ? (
        <img
          src={value}
          alt="Cover preview"
          className="h-28 w-full rounded-lg object-cover border border-[var(--border-hairline)]"
        />
      ) : null}
    </div>
  );
}
