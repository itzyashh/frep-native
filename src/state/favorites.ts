import { create } from 'zustand';

type FavoritesState = {
  /** Favourite dish ids. Replaced (never mutated) on change, so selectors see a new value. */
  ids: ReadonlySet<string>;
  toggle: (dishId: string) => void;
};

// In-memory only, shared by the Meals screen and dish detail. TODO: persist / sync with the backend.
export const useFavoritesStore = create<FavoritesState>()((set) => ({
  ids: new Set(),
  toggle: (dishId) =>
    set((state) => {
      const next = new Set(state.ids);
      if (next.has(dishId)) next.delete(dishId);
      else next.add(dishId);
      return { ids: next };
    }),
}));
