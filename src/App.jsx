/**
 * App shell: header, the current view and the Favorites/About dialogs.
 * @owner Jordan
 */
import { useState } from "react";
import Header from "./components/Header";
import { AboutDialog } from "./components/AboutDialog";
import { FavoritesDialog } from "./components/FavoritesDialog";
import Loading from "./components/Loading";
import { useData } from "./context/DataContext";
import GalleryView from "./views/GalleryView";
import ArtistView from "./views/ArtistView";
import PaintingFilterView from "./views/PaintingFilterView";

const VIEWS = { galleries: GalleryView, artists: ArtistView, paintings: PaintingFilterView };

export default function App() {
  const { loading, error } = useData();
  const [view, setView] = useState("galleries");
  const View = VIEWS[view];
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="flex h-dvh flex-col">
      <Header
        view={view}
        onNavigate={setView}
        onFavorites={() => setFavoritesOpen(true)}
        onAbout={() => setAboutOpen(true)}
      />
      {loading && <Loading />}
      {error && (
        <div role="alert" className="alert alert-error m-4">
          Could not load data: {error.message}
        </div>
      )}
      {!loading && !error && <View />}
      <FavoritesDialog open={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}
