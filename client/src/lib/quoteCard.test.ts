import { describe, expect, it } from 'vitest';
import { buildQuoteCardSvg } from './quoteCard';

describe('buildQuoteCardSvg', () => {
  it('generates dark editorial SVG quote card with escaped text', () => {
    const svg = buildQuoteCardSvg(
      'Design <systems> scale clarity.',
      'Marcus Vance',
      'Editorial UI',
    );

    expect(svg).toContain('fill="#121212"');
    expect(svg).toContain('Design &lt;systems&gt; scale clarity.');
    expect(svg).toContain('Marcus Vance');
  });
});

