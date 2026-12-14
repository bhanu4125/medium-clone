import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { PrivacyToast } from './PrivacyToast';

describe('PrivacyToast', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('persists consent to localStorage when clicking I understand', async () => {
    const user = userEvent.setup();
    render(<PrivacyToast />);

    expect(screen.getByText('Your Privacy Choices')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'I understand' }));

    expect(window.localStorage.getItem('medium_privacy_consent_v1')).toBeTruthy();
    expect(screen.queryByText('Your Privacy Choices')).not.toBeInTheDocument();
  });

  it('opens granular cookie preferences modal', async () => {
    const user = userEvent.setup();
    render(<PrivacyToast />);

    await user.click(screen.getByRole('button', { name: 'Manage preferences' }));
    expect(screen.getByRole('dialog', { name: 'Privacy Preferences' })).toBeInTheDocument();
  });
});

