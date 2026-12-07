/**
 * App shell: header, routes and the Favorites/About dialogs.
 * @owner Jordan
 * TODO:
 * - routes: "/" GalleryView, "/artists" ArtistView, "/paintings" PaintingFilterView
 * - render FavoritesDialog and AboutDialog with the state below
 */
import { useState } from "react";
import Header from "./components/Header";
import Loading from "./components/Loading";
import { useData } from "./context/DataContext";

export default function App() {
  const { loading, error } = useData();
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <>
      <Header onFavorites={() => setFavoritesOpen(true)} onAbout={() => setAboutOpen(true)} />
      {loading && <Loading />}
      {error && (
        <div role="alert" className="alert alert-error m-4">
          Could not load data: {error.message}
        </div>
      )}
    </>
  );
}
