import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlockPreview } from './CodeBlockPreview';

describe('CodeBlockPreview', () => {
  it('renders language header and code content', () => {
    render(<CodeBlockPreview code="const x = 42;" language="typescript" />);
    expect(screen.getByText('typescript')).toBeInTheDocument();
    expect(screen.getByText('const x = 42;')).toBeInTheDocument();
  });
});
