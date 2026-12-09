/**
 * Artist view: artist list, selected artist's details, and their paintings.
 * @owner Tai
 * Clicking a painting opens PaintingDialog.
 */
import { useState } from "react";
import { PaletteIcon } from "@phosphor-icons/react";
import { useData } from "../context/DataContext";
import ArtistList from "../components/ArtistList";
import ArtistInfo from "../components/ArtistInfo";
import { PaintingTable } from "../components/PaintingTable";
import { PaintingDialog } from "../components/PaintingDialog";
import { artistName } from "../utils/painting";

export default function ArtistView() {
  const { artists, paintings } = useData();
  const [artist, setArtist] = useState(null);
  const [painting, setPainting] = useState(null);

  const artistPaintings = artist ? paintings.filter((p) => p.artistID === artist.artistId) : [];

  return (
    <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[18rem_minmax(0,1fr)_minmax(0,1.4fr)]">
      <aside className="flex min-h-0 flex-col border-base-300 bg-base-100 lg:border-r">
        <ArtistList artists={artists} selectedId={artist?.artistId ?? null} onSelect={setArtist} />
      </aside>

      {artist ? (
        <>
          <section className="min-h-0 overflow-y-auto border-base-300 lg:border-r">
            <ArtistInfo artist={artist} />
          </section>
          <section className="flex min-h-0 flex-col" aria-label={`Paintings by ${artistName(artist)}`}>
            <h2 className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wide opacity-60">
              Paintings ({artistPaintings.length})
            </h2>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <PaintingTable
                paintings={artistPaintings}
                columns={["thumb", "title", "year"]}
                defaultSort="title"
                sortable={["title", "year"]}
                onSelect={setPainting}
              />
            </div>
          </section>
        </>
      ) : (
        <section className="flex flex-col items-center justify-center gap-3 p-8 text-center opacity-60 lg:col-span-2">
          <PaletteIcon size={56} aria-hidden="true" />
          <p className="text-lg">Select an artist to see their details and paintings.</p>
        </section>
      )}

      <PaintingDialog painting={painting} onClose={() => setPainting(null)} />
    </main>
  );
}
