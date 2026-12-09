import { useSyncExternalStore } from 'react';

// In-memory only, shared by the Meals screen and dish detail. TODO: persist / sync with the backend.
let favorites: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleFavorite(dishId: string) {
  const next = new Set(favorites);
  if (next.has(dishId)) next.delete(dishId);
  else next.add(dishId);
  favorites = next;
  listeners.forEach((listener) => listener());
}

/** Set of favourite dish ids; re-renders when it changes. */
export function useFavorites(): ReadonlySet<string> {
  return useSyncExternalStore(subscribe, () => favorites);
}
