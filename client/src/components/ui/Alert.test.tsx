import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Alert } from './Alert';

describe('Alert', () => {
  it('renders alert message with role="alert"', () => {
    render(<Alert tone="warning">Draft autosave paused offline.</Alert>);
    expect(screen.getByRole('alert')).toHaveTextContent('Draft autosave paused offline.');
  });
});
