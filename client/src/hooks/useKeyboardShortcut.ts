import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  metaOrCtrl?: boolean;
  enabled?: boolean;
}

export function useKeyboardShortcut(
  options: ShortcutOptions,
  handler: (event: KeyboardEvent) => void,
) {
  const { key, metaOrCtrl = false, enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const listener = (event: KeyboardEvent) => {
      const modifierOk = metaOrCtrl ? event.metaKey || event.ctrlKey : true;
      if (modifierOk && event.key.toLowerCase() === key.toLowerCase()) {
        handler(event);
      }
    };

    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [enabled, handler, key, metaOrCtrl]);
}
