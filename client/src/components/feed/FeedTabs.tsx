'use client';

import { Tabs } from '@/components/ui';
import type { FeedTab } from '@/types/feed';

interface FeedTabsProps {
  activeTab: FeedTab;
  onChange: (tab: FeedTab) => void;
}

const FEED_TABS = [
  { id: 'for-you', label: 'For you' },
  { id: 'featured', label: 'Featured' },
] as const;

export function FeedTabs({ activeTab, onChange }: FeedTabsProps) {
  return (
    <div className="sticky top-[57px] z-20 bg-[var(--bg-primary)]/95 pt-4 backdrop-blur-sm">
      <Tabs
        tabs={FEED_TABS}
        activeTab={activeTab}
        onChange={onChange}
        layoutId="center-feed-tab-underline"
      />
    </div>
  );
}

