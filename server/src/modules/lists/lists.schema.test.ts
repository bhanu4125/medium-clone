import { describe, expect, it } from 'vitest';
import {
  addListItemSchema,
  createListSchema,
  listIdParamsSchema,
  listItemParamsSchema,
} from './lists.schema.js';

describe('lists schemas', () => {
  it('validates createListSchema with default privacy', () => {
    const parsed = createListSchema.parse({ name: '  System Design  ' });
    expect(parsed).toEqual({ name: 'System Design', isPrivate: false });
  });

  it('validates addListItemSchema and params schemas', () => {
    expect(addListItemSchema.parse({ articleId: 'art_1', note: 'Great diagram' })).toEqual({
      articleId: 'art_1',
      note: 'Great diagram',
    });
    expect(listIdParamsSchema.parse({ id: 'list_1' })).toEqual({ id: 'list_1' });
    expect(listItemParamsSchema.parse({ id: 'list_1', articleId: 'art_1' })).toEqual({
      id: 'list_1',
      articleId: 'art_1',
    });
  });
});

