import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useFeedStore } from '@/stores/useFeedStore';
import { useToastStore } from '@/stores/useToastStore';
import type { FeedArticle } from '@/types/feed';
import { ArticleCard } from './ArticleCard';

const SAMPLE_ARTICLE: FeedArticle = {
  id: 'art-1',
  title: 'Designing Dark Editorial Interfaces That Breathe',
  subtitle: 'Restrained contrast and serif rhythm.',
  slug: 'designing-dark-editorial-interfaces',
  excerpt: 'Restrained contrast and serif rhythm.',
  coverImageUrl: 'https://images.unsplash.com/photo-1.jpg',
  readingTimeMins: 6,
  isMemberOnly: true,
  isFeatured: true,
  publishedAt: new Date().toISOString(),
  author: {
    id: 'auth-1',
    name: 'Marcus Vance',
    username: 'marcusvance',
    avatarUrl: null,
    isVerified: true,
  },
  publication: {
    id: 'pub-1',
    name: 'The Craft of Software',
    slug: 'the-craft-of-software',
    avatarUrl: null,
  },
  tags: [],
  totalClaps: 11500,
  commentCount: 42,
  repostCount: 8,
};

describe('ArticleCard', () => {
  it('renders publication metadata, serif title, member star, and clap count', () => {
    render(<ArticleCard article={SAMPLE_ARTICLE} />);

    expect(screen.getByText('In The Craft of Software')).toBeInTheDocument();
    expect(screen.getByText('Marcus Vance')).toBeInTheDocument();
    expect(
      screen.getByText('Designing Dark Editorial Interfaces That Breathe'),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Member-only story')).toBeInTheDocument();
    expect(screen.getByText('11.5K')).toBeInTheDocument();
  });

  it('triggers Show less feedback toast', async () => {
    const user = userEvent.setup();
    useFeedStore.setState({ items: [SAMPLE_ARTICLE], mutedIds: [] });
    useToastStore.setState({ toasts: [] });

    render(<ArticleCard article={SAMPLE_ARTICLE} />);
    await user.click(screen.getByRole('button', { name: 'Show less like this' }));

    expect(useToastStore.getState().toasts[0]?.message).toBe(
      "We'll show fewer stories like this",
    );
  });
});

