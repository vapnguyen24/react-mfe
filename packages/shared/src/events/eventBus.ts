import type { MfeEventMap } from '@mfe/types';

const MFE_PREFIX = 'mfe:' as const;

type EventKey = keyof MfeEventMap;
type EventHandler<K extends EventKey> = (data: MfeEventMap[K]) => void;

class EventBus {
  emit<K extends EventKey>(event: K, data: MfeEventMap[K]): void {
    window.dispatchEvent(
      new CustomEvent(`${MFE_PREFIX}${event}`, {
        detail: data,
        bubbles: false,
      })
    );
  }

  on<K extends EventKey>(event: K, handler: EventHandler<K>): () => void {
    const key = `${MFE_PREFIX}${event}`;
    const wrappedHandler = (e: Event) => handler((e as CustomEvent<MfeEventMap[K]>).detail);
    window.addEventListener(key, wrappedHandler);
    return () => window.removeEventListener(key, wrappedHandler);
  }

  once<K extends EventKey>(event: K, handler: EventHandler<K>): void {
    const unsub = this.on(event, data => {
      handler(data);
      unsub();
    });
  }
}

export const eventBus = new EventBus();
