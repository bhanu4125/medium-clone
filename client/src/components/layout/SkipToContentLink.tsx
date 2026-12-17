'use client';

export function SkipToContentLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#FFC017] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#121212]"
    >
      Skip to content
    </a>
  );
}
