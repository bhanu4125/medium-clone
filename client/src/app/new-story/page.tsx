'use client';

import { useState } from 'react';
import { BlockEditor } from '@/components/editor/BlockEditor';
import { PublishModal } from '@/components/editor/PublishModal';

export default function NewStoryPage() {
  const [isPublishOpen, setIsPublishOpen] = useState(false);

  return (
    <>
      <BlockEditor onOpenPublish={() => setIsPublishOpen(true)} />
      <PublishModal isOpen={isPublishOpen} onClose={() => setIsPublishOpen(false)} />
    </>
  );
}

