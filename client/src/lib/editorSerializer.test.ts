import { describe, expect, it } from 'vitest';
import { countEditorWords, serializeBlocksToHtml } from './editorSerializer';

describe('editorSerializer', () => {
  it('serializes editorial blocks to semantic HTML', () => {
    const html = serializeBlocksToHtml([
      { id: '1', type: 'heading1', content: 'Editorial Craft' },
      { id: '2', type: 'paragraph', content: 'Hello world', dropCap: true },
      { id: '3', type: 'divider', content: '' },
    ]);

    expect(html).toContain('<h1>Editorial Craft</h1>');
    expect(html).toContain('<p data-dropcap="true">Hello world</p>');
    expect(html).toContain('<hr />');
  });

  it('counts words across title, subtitle, and blocks', () => {
    const count = countEditorWords('My Title', 'Short sub', [
      { id: '1', type: 'paragraph', content: 'One two three four' },
    ]);
    expect(count).toBe(8);
  });
});
