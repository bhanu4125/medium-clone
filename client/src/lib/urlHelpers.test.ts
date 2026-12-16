import { describe, expect, it } from 'vitest';
import { getArticleUrl, getAuthorProfileUrl, getPublicationUrl } from './urlHelpers';

describe('urlHelpers', () => {
  it('builds canonical article, author, and publication routes', () => {
    expect(getArticleUrl('dark-ui')).toBe('/p/dark-ui');
    expect(getAuthorProfileUrl('@elenarostova')).toBe('/@elenarostova');
    expect(getPublicationUrl('craft-of-software')).toBe('/pub/craft-of-software');
  });
});
