import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '@/lib/api';
import { SearchBar } from './SearchBar';

vi.mock('@/lib/api', () => ({
  apiRequest: vi.fn(),
}));

const mockedApi = apiRequest as unknown as ReturnType<typeof vi.fn>;

describe('SearchBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('focuses on Cmd+K and renders instant search results', async () => {
    const user = userEvent.setup();
    mockedApi.mockResolvedValue({
      query: 'design',
      articles: [
        {
          id: 'a1',
          title: 'Designing Dark Editorial UIs',
          slug: 'designing-dark-editorial-uis',
          highlightedTitle: 'Designing',
          author: { name: 'Marcus Vance', username: 'marcusvance' },
        },
      ],
      authors: [],
      tags: [],
    });

    render(<SearchBar />);
    const input = screen.getByRole('searchbox', { name: 'Search Medium' });

    await user.keyboard('{Meta>}k{/Meta}');
    expect(input).toHaveFocus();

    await user.type(input, 'design');

    await waitFor(() => {
      expect(screen.getByText('Designing Dark Editorial UIs')).toBeInTheDocument();
    });
  });
});

