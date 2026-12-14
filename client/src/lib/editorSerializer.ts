import type { EditorBlock } from '@/types/editor';

export function serializeBlocksToHtml(blocks: EditorBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'heading1':
          return `<h1>${block.content}</h1>`;
        case 'heading2':
          return `<h2>${block.content}</h2>`;
        case 'quote':
          return `<blockquote>${block.content}</blockquote>`;
        case 'code':
          return `<pre><code class="language-${block.language ?? 'typescript'}">${block.content}</code></pre>`;
        case 'image':
          return `<figure data-layout="${block.imageLayout ?? 'inset'}"><img src="${block.imageUrl ?? ''}" alt="${block.caption ?? ''}" />${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}</figure>`;
        case 'embed':
          return `<div data-embed="${block.embedUrl ?? ''}">${block.content}</div>`;
        case 'divider':
          return `<hr />`;
        case 'paragraph':
        default:
          return `<p${block.dropCap ? ' data-dropcap="true"' : ''}>${block.content}</p>`;
      }
    })
    .join('\n');
}

export function countEditorWords(title: string, subtitle: string, blocks: EditorBlock[]): number {
  const combined = [title, subtitle, ...blocks.map((b) => b.content)]
    .join(' ')
    .trim();
  if (!combined) return 0;
  return combined.split(/\s+/).filter(Boolean).length;
}
