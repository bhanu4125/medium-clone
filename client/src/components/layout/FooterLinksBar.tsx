'use client';

import Link from 'next/link';

const LINKS = ['Help', 'Status', 'About', 'Careers', 'Press', 'Blog', 'Privacy', 'Rules', 'Terms'];

export function FooterLinksBar() {
  return (
    <footer className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-[var(--text-muted)]">
      {LINKS.map((label) => (
        <Link key={label} href="#" className="hover:text-[var(--text-secondary)]">
          {label}
        </Link>
      ))}
    </footer>
  );
}
