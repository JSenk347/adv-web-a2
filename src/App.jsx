/**
 * App shell: header, routes and the Favorites/About dialogs.
 * @owner Jordan
 */
import { useState } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/Header";
import { AboutDialog } from "./components/AboutDialog";
import { FavoritesDialog } from "./components/FavoritesDialog";
import Loading from "./components/Loading";
import { useData } from "./context/DataContext";
import GalleryView from "./views/GalleryView";
import ArtistView from "./views/ArtistView";
import PaintingFilterView from "./views/PaintingFilterView";

export default function App() {
  const { loading, error } = useData();
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="flex h-dvh flex-col">
      <Header onFavorites={() => setFavoritesOpen(true)} onAbout={() => setAboutOpen(true)} />
      {loading && <Loading />}
      {error && (
        <div role="alert" className="alert alert-error m-4">
          Could not load data: {error.message}
        </div>
      )}
      {!loading && !error && (
        <Routes>
          <Route path="/" element={<GalleryView />} />
          <Route path="/paintings" element={<PaintingFilterView />} />
          <Route path="/artists" element={<ArtistView />} />
        </Routes>
      )}
      <FavoritesDialog open={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}
