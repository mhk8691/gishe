import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";

const STORAGE_KEY = "gisheh_favorites_v1";

const FavoritesContext = createContext(null);

// Minimal, serializable shape for a saved item (no nested API data)
// { id, type: 'movie'|'tv'|'collection', title, poster, rating, date }

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { movie: {}, tv: {}, collection: {} };
    const parsed = JSON.parse(raw);
    return {
      movie: parsed.movie || {},
      tv: parsed.tv || {},
      collection: parsed.collection || {},
    };
  } catch {
    return { movie: {}, tv: {}, collection: {} };
  }
}

export function FavoritesProvider({ children }) {
  const [state, setState] = useState(loadInitial);

  // Persist to localStorage on any change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }, [state]);

  // Check if an item is saved
  const isFavorite = useCallback(
    (type, id) => !!state[type]?.[id],
    [state]
  );

  // Toggle a saved item. `item` must contain id, type, title, poster, rating, date
  const toggleFavorite = useCallback((item) => {
    const { type, id } = item;
    if (!type || !id) return;
    setState((prev) => {
      const bucket = { ...prev[type] };
      if (bucket[id]) {
        delete bucket[id];
      } else {
        bucket[id] = item;
      }
      return { ...prev, [type]: bucket };
    });
  }, []);

  // Count of saved items across/within a category
  const count = useCallback(
    (type) => (type ? Object.keys(state[type] || {}).length : 0),
    [state]
  );

  // Array of saved items for a category, newest-first (insertion order reversed)
  const list = useCallback(
    (type) => Object.values(state[type] || {}).reverse(),
    [state]
  );

  const value = useMemo(
    () => ({ state, isFavorite, toggleFavorite, count, list }),
    [state, isFavorite, toggleFavorite, count, list]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
