import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useDocumentTitle } from './useDocumentTitle';

describe('useDocumentTitle', () => {
  it('sets document title with Medium suffix', () => {
    renderHook(() => useDocumentTitle('Your library'));
    expect(document.title).toBe('Your library — Medium');
  });
});
