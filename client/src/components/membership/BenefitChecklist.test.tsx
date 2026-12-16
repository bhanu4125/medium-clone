import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BenefitChecklist } from './BenefitChecklist';

describe('BenefitChecklist', () => {
  it('renders membership perks list', () => {
    render(<BenefitChecklist items={['Ad-free reading', 'Audio narrations']} accentGold />);
    expect(screen.getByText('Ad-free reading')).toBeInTheDocument();
    expect(screen.getByText('Audio narrations')).toBeInTheDocument();
  });
});
