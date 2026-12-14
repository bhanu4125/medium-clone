'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import type { SearchPreviewResults } from '@/types/domain';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchPreviewResults | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (event.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const data = await apiRequest<SearchPreviewResults>(
          `/search?q=${encodeURIComponent(trimmed)}&limit=4`,
        );
        setResults(data);
      } catch {
        setResults(null);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={containerRef} className="relative w-full max-w-[260px] sm:max-w-[300px]">
      <div className="flex h-10 items-center gap-2.5 rounded-full bg-[var(--bg-elevated)] px-3.5 border border-[var(--border-hairline)] focus-within:border-[var(--border-strong)]">
        <Search className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search"
          aria-label="Search Medium"
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
        />
        <kbd className="hidden rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] sm:inline-block">
          ⌘K
        </kbd>
      </div>

      {isOpen && results ? (
        <div
          role="listbox"
          aria-label="Search suggestions"
          className="absolute left-0 right-0 z-40 mt-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 shadow-2xl"
        >
          {results.articles.length > 0 ? (
            <div>
              <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Stories
              </p>
              {results.articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/p/${article.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-2 py-1.5 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                >
                  <p className="line-clamp-1 font-medium">{article.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{article.author.name}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-2 py-2 text-xs text-[var(--text-secondary)]">
              No matching stories found for &ldquo;{results.query}&rdquo;
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

