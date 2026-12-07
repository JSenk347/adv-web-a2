/**
 * Favorite galleries, artists and paintings, persisted in localStorage.
 * @owner Jordan
 * useFavorites() → { favorites: { galleries, artists, paintings },
 *   addFavorite(type, item), removeFavorite(type, id), clearFavorites(), count }
 */
import { createContext, useContext, useEffect, useState } from "react";

const KEY = "favorites";
const EMPTY = { galleries: [], artists: [], paintings: [] };
// CSV id casing differs per table (see CONTRACT.md)
const ID = { galleries: "galleryId", artists: "artistId", paintings: "paintingID" };

const FavoritesContext = createContext(null);

function load() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return EMPTY;
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(load);
  const [toast, setToast] = useState(null);

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(favorites)), [favorites]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const addFavorite = (type, item) => {
    if (favorites[type].some((f) => f[ID[type]] === item[ID[type]])) return;
    setFavorites({ ...favorites, [type]: [...favorites[type], item] });
    setToast("Added to favorites");
  };

  const removeFavorite = (type, id) =>
    setFavorites({ ...favorites, [type]: favorites[type].filter((f) => f[ID[type]] !== id) });

  const clearFavorites = () => setFavorites(EMPTY);

  const count = favorites.galleries.length + favorites.artists.length + favorites.paintings.length;

  return (
    <FavoritesContext value={{ favorites, addFavorite, removeFavorite, clearFavorites, count }}>
      {children}
      {toast && (
        <div className="toast toast-end">
          <div className="alert alert-success">{toast}</div>
        </div>
      )}
    </FavoritesContext>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
