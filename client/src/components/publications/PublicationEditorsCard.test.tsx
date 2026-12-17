import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PublicationEditorsCard } from './PublicationEditorsCard';

describe('PublicationEditorsCard', () => {
  it('renders editorial team members and roles', () => {
    render(
      <PublicationEditorsCard
        editors={[{ id: '1', name: 'Elena Rostova', username: 'elenarostova', role: 'EDITOR' }]}
      />,
    );
    expect(screen.getByText('Elena Rostova')).toBeInTheDocument();
    expect(screen.getByText('EDITOR')).toBeInTheDocument();
  });
});
