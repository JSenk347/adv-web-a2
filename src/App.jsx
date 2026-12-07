/**
 * App shell: header, routes and the Favorites/About dialogs.
 * @owner Jordan
 * TODO:
 * - show <Loading /> while data loads, an error message if it fails
 * - routes: "/" GalleryView, "/artists" ArtistView, "/paintings" PaintingFilterView
 * - render FavoritesDialog and AboutDialog with the state below
 */
import { useState } from "react";
import Header from "./components/Header";

export default function App() {
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <Header onFavorites={() => setFavoritesOpen(true)} onAbout={() => setAboutOpen(true)} />
  );
}
