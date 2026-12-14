import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ArticleView } from './ArticleView';

describe('ArticleView', () => {
  it('renders article content and opens AudioPlayer and ResponsesDrawer', async () => {
    const user = userEvent.setup();
    render(<ArticleView slug="designing-dark-editorial-interfaces" />);

    expect(
      screen.getByText('Designing Dark Editorial Interfaces'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Listen to story' }));
    expect(screen.getByRole('region', { name: 'Audio article player' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open margin notes' }));
    expect(screen.getByRole('dialog', { name: 'Margin notes' })).toBeInTheDocument();
  });
});

