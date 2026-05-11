import { useEffect } from 'react';
import type { MfeEventMap } from '@mfe/types';
import { eventBus } from '../events/eventBus';

type EventKey = keyof MfeEventMap;

export function useEventBus<K extends EventKey>(
  event: K,
  handler: (data: MfeEventMap[K]) => void
): void {
  useEffect(() => {
    const unsub = eventBus.on(event, handler);
    return unsub;
  }, [event, handler]);
}
