import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useIntersectionObserver } from './useIntersectionObserver';

function ObserverHarness({ onIntersect }: { onIntersect: () => void }) {
  const ref = useIntersectionObserver(onIntersect, true);
  return <div ref={ref} data-testid="sentinel" />;
}

describe('useIntersectionObserver', () => {
  it('observes sentinel element and triggers callback on intersection', () => {
    const observeMock = vi.fn();
    const disconnectMock = vi.fn();
    let capturedCallback: IntersectionObserverCallback | null = null;

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        capturedCallback = cb;
      }
      observe = observeMock;
      disconnect = disconnectMock;
      unobserve = vi.fn();
      takeRecords = () => [];
      root = null;
      rootMargin = '';
      thresholds = [];
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    const onIntersect = vi.fn();
    const { unmount } = render(<ObserverHarness onIntersect={onIntersect} />);

    expect(observeMock).toHaveBeenCalledTimes(1);
    const cb = capturedCallback as IntersectionObserverCallback | null;
    cb?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(onIntersect).toHaveBeenCalledTimes(1);

    unmount();
    expect(disconnectMock).toHaveBeenCalledTimes(1);
    vi.unstubAllGlobals();
  });
});

