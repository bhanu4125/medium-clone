'use client';

import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { Button, Modal } from '@/components/ui';

const PRIVACY_STORAGE_KEY = 'medium_privacy_consent_v1';

interface PrivacyPreferences {
  essential: boolean;
  analytics: boolean;
  personalization: boolean;
}

export function PrivacyToast() {
  const [visible, setVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prefs, setPrefs] = useState<PrivacyPreferences>({
    essential: true,
    analytics: true,
    personalization: true,
  });

  useEffect(() => {
    const saved = window.localStorage.getItem(PRIVACY_STORAGE_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const persistConsent = (nextPrefs: PrivacyPreferences) => {
    window.localStorage.setItem(PRIVACY_STORAGE_KEY, JSON.stringify(nextPrefs));
    setVisible(false);
    setIsModalOpen(false);
  };

  if (!visible && !isModalOpen) {
    return null;
  }

  return (
    <>
      {visible ? (
        <aside
          role="region"
          aria-label="Your Privacy Choices"
          className="fixed bottom-4 left-4 z-40 w-[320px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <ShieldCheck className="h-4 w-4 text-[#1A8917]" />
              <span>Your Privacy Choices</span>
            </div>
            <button
              type="button"
              onClick={() => persistConsent(prefs)}
              aria-label="Close privacy notice"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            We use cookies to improve your reading experience, personalize stories, and measure site performance.
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="text-xs font-medium text-[var(--text-primary)] underline underline-offset-2"
            >
              Manage preferences
            </button>
            <Button size="sm" variant="primary" onClick={() => persistConsent(prefs)}>
              I understand
            </Button>
          </div>
        </aside>
      ) : null}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Privacy Preferences"
        description="Choose which cookies Medium may store on this browser."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] p-3">
            <div>
              <p className="text-sm font-medium">Essential Cookies</p>
              <p className="text-xs text-[var(--text-secondary)]">Required for authentication and security.</p>
            </div>
            <span className="text-xs font-semibold text-[#1A8917]">Always Active</span>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[var(--border-hairline)] p-3">
            <div>
              <p className="text-sm font-medium">Analytics</p>
              <p className="text-xs text-[var(--text-secondary)]">Helps authors understand story read ratios.</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.analytics}
              onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
              className="h-4 w-4 accent-[#1A8917]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[var(--border-hairline)] p-3">
            <div>
              <p className="text-sm font-medium">Personalization</p>
              <p className="text-xs text-[var(--text-secondary)]">Tailors your For you editorial feed.</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.personalization}
              onChange={(e) => setPrefs((p) => ({ ...p, personalization: e.target.checked }))}
              className="h-4 w-4 accent-[#1A8917]"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => persistConsent(prefs)}>
              Save preferences
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

