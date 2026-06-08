import { useEffect, useCallback, useRef } from 'react';
import { SortChoice } from '../types';

export function useKeyboard(
  isActive: boolean,
  onSort: (choice: SortChoice) => void
) {
  const lockedRef = useRef(false);
  const callbackRef = useRef(onSort);
  callbackRef.current = onSort;

  const unlock = useCallback(() => {
    lockedRef.current = false;
  }, []);

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (lockedRef.current) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        lockedRef.current = true;
        callbackRef.current('rotten');
        setTimeout(unlock, 300);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        lockedRef.current = true;
        callbackRef.current('fresh');
        setTimeout(unlock, 300);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, unlock]);
}
