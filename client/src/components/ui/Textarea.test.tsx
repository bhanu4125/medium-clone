import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('renders labeled textarea', () => {
    render(<Textarea label="Bio" placeholder="Tell your story" />);
    expect(screen.getByLabelText('Bio')).toHaveAttribute('placeholder', 'Tell your story');
  });
});
