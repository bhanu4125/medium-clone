'use client';

import { Skeleton } from '@/components/ui';

export function FeedSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div aria-label="Loading stories" className="divide-y divide-[var(--border-hairline)]">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="py-6">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-5" rounded="full" />
            <Skeleton className="h-3.5 w-44" />
          </div>
          <div className="mt-3 flex items-start justify-between gap-6">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-4/5" />
              <Skeleton className="h-4 w-3/5" />
            </div>
            <Skeleton className="h-[70px] w-[112px] shrink-0 sm:h-[100px] sm:w-[160px]" />
          </div>
          <div className="mt-4 flex items-center gap-4">
            <Skeleton className="h-3.5 w-16" />
            <Skeleton className="h-3.5 w-12" />
          </div>
        </div>
      ))}
    </div>
  );
}

