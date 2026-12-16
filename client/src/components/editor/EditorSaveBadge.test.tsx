import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditorSaveBadge } from './EditorSaveBadge';

describe('EditorSaveBadge', () => {
  it('displays Offline when disconnected and Saved when persisted', () => {
    const { rerender } = render(<EditorSaveBadge status="saving" isOnline={false} />);
    expect(screen.getByText('Offline')).toBeInTheDocument();

    rerender(<EditorSaveBadge status="saved" isOnline={true} />);
    expect(screen.getByText('Saved')).toBeInTheDocument();
  });
});
