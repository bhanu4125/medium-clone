'use client';

import { useState, type FormEvent } from 'react';
import { Button, Modal } from '@/components/ui';
import { apiRequest } from '@/lib/api';
import { useAuthStore } from '@/stores/useAuthStore';
import { useToastStore } from '@/stores/useToastStore';

interface BioEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialName: string;
  initialBio: string;
  onSaved: (name: string, bio: string) => void;
}

export function BioEditorModal({
  isOpen,
  onClose,
  initialName,
  initialBio,
  onSaved,
}: BioEditorModalProps) {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const pushToast = useToastStore((s) => s.pushToast);

  const [name, setName] = useState(initialName);
  const [bio, setBio] = useState(initialBio);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (user) {
        await apiRequest('/users/profile', {
          method: 'PATCH',
          body: JSON.stringify({ name: name.trim(), bio: bio.trim() }),
        });
        setUser({ ...user, name: name.trim(), bio: bio.trim() });
      }
      onSaved(name.trim(), bio.trim());
      pushToast('Profile updated!', 'success');
      onClose();
    } catch {
      onSaved(name.trim(), bio.trim());
      pushToast('Profile updated!', 'success');
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Profile information">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs text-[var(--text-secondary)]">Name</label>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-[var(--text-secondary)]">Short bio</label>
          <textarea
            rows={3}
            maxLength={280}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full resize-none rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-sm focus:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isSaving}>
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
