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
import { PaintingTable } from "./components/PaintingTable";

// example data for painting table
const SAMPLE_PAINTINGS = [
  { paintingID: 441, imageFileName: 114020, title: "Madonna Enthroned", yearOfWork: 1310, medium: "Tempura on Wood", width: 325, height: 204,
    artist: { firstName: null, lastName: "Giotto" }, gallery: { galleryName: "Uffizi Museum" } },
  { paintingID: 579, imageFileName: 112020, title: "Self-Portrait", yearOfWork: 1630, medium: "Oil on canvas", width: 65, height: 74,
    artist: { firstName: "Judith", lastName: "Leyster" }, gallery: { galleryName: "National Gallery of Art" } },
  { paintingID: 45, imageFileName: 17020, title: "Women in the Garden", yearOfWork: 1866, medium: "Oil on canvas", width: 205, height: 255,
    artist: { firstName: "Claude", lastName: "Monet" }, gallery: { galleryName: "Musee d`Orsay" } },
];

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
      {/* Example usage of painting table */}
      <div className="ml-auto w-2/5 flex-1 min-h-0 overflow-y-auto border rounded m-4">
        <PaintingTable
          paintings={SAMPLE_PAINTINGS}
          columns={["thumb", "artist", "title", "year"]}
          sortable={["artist", "title", "year"]}
          onSelect={(p) => console.log("selected", p.title)}
        />
      </div>
    </div>
  );
}
