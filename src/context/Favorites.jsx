import { createContext, useCallback, useContext, useMemo, useState } from "react";

const FavoritesContext = createContext(null);
const KEY = "favorites";

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
  });

  const toggle = useCallback((id) => {
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const restore = useCallback((list) => {
    localStorage.setItem(KEY, JSON.stringify(list));
    setIds(list);
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem(KEY);
    setIds([]);
  }, []);

  const value = useMemo(() => ({ ids, has: (id) => ids.includes(id), toggle, clear, restore, count: ids.length }), [ids, toggle, clear, restore]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export const useFavorites = () => useContext(FavoritesContext);
