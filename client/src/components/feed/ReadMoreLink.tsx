'use client';

import Link from 'next/link';
import { getArticleUrl } from '@/lib/urlHelpers';

interface ReadMoreLinkProps {
  slug: string;
  label?: string;
}

export function ReadMoreLink({ slug, label = 'Read full story →' }: ReadMoreLinkProps) {
  return (
    <Link href={getArticleUrl(slug)} className="text-xs font-medium text-[#1A8917] hover:underline">
      {label}
    </Link>
  );
}
