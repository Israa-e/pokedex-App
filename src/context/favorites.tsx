import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';

const STORAGE_KEY = 'pokedex.favorites.v1';

interface Favorites {
  ids: ReadonlySet<number>;
  /** False until saved favorites are loaded. */
  ready: boolean;
  toggle: (id: number) => void;
}

const FavoritesContext = createContext<Favorites | null>(null);

function parse(raw: string | null): number[] {
  try {
    const value: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(value) ? value.filter((id): id is number => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<ReadonlySet<number>>(new Set());
  const [ready, setReady] = useState(false);
  const current = useRef(ids);
  // Stays false if reading failed, so an empty list never overwrites saved favorites.
  const canSave = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        current.current = new Set(parse(raw));
        canSave.current = true;
        setIds(current.current);
      })
      .catch((error) => console.warn('Could not load favorites', error))
      .finally(() => setReady(true));
  }, []);

  const toggle = useCallback((id: number) => {
    const next = new Set(current.current);
    if (!next.delete(id)) next.add(id);
    current.current = next;
    setIds(next);
    if (canSave.current) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([...next])).catch((error) =>
        console.warn('Could not save favorites', error),
      );
    }
  }, []);

  const value = useMemo(() => ({ ids, ready, toggle }), [ids, ready, toggle]);
  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}

export function useFavorites() {
  const context = use(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider');
  return context;
}
