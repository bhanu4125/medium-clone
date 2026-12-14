import { useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { serializeBlocksToHtml } from '@/lib/editorSerializer';
import { useAuthStore } from '@/stores/useAuthStore';
import { useEditorStore } from '@/stores/useEditorStore';

export function useAutoSave(delayMs = 800) {
  const user = useAuthStore((s) => s.user);
  const articleId = useEditorStore((s) => s.articleId);
  const title = useEditorStore((s) => s.title);
  const subtitle = useEditorStore((s) => s.subtitle);
  const blocks = useEditorStore((s) => s.blocks);
  const setArticleId = useEditorStore((s) => s.setArticleId);
  const setSaveStatus = useEditorStore((s) => s.setSaveStatus);

  useEffect(() => {
    if (!title.trim() && blocks.every((b) => !b.content.trim())) {
      return;
    }

    const timer = setTimeout(async () => {
      if (!user) {
        setSaveStatus('saved');
        return;
      }

      try {
        const content = serializeBlocksToHtml(blocks);
        if (!articleId) {
          const created = await apiRequest<{ article: { id: string } }>('/articles', {
            method: 'POST',
            body: JSON.stringify({
              title: title.trim() || 'Untitled story',
              subtitle: subtitle.trim() || null,
              content,
            }),
          });
          setArticleId(created.article.id);
        } else {
          await apiRequest(`/articles/${articleId}`, {
            method: 'PATCH',
            body: JSON.stringify({
              title: title.trim() || 'Untitled story',
              subtitle: subtitle.trim() || null,
              content,
            }),
          });
        }
        setSaveStatus('saved');
      } catch {
        setSaveStatus('error');
      }
    }, delayMs);

    return () => clearTimeout(timer);
  }, [articleId, blocks, delayMs, setArticleId, setSaveStatus, subtitle, title, user]);
}

