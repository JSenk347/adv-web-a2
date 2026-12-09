/**
 * Gallery view (home page): gallery list, selected gallery's details, and its paintings.
 * @owner Jordan
 * Clicking a painting opens PaintingDialog.
 */
import { useState } from "react";
import { BankIcon } from "@phosphor-icons/react";
import { useData } from "../context/DataContext";
import GalleryList from "../components/GalleryList";
import GalleryInfo from "../components/GalleryInfo";
import { PaintingTable } from "../components/PaintingTable";
import { PaintingDialog } from "../components/PaintingDialog";

export default function GalleryView() {
  const { galleries, paintings } = useData();
  const [gallery, setGallery] = useState(null);
  const [painting, setPainting] = useState(null);

  // paintings.galleryID references galleries.galleryId (CSV casing, see CONTRACT.md)
  const galleryPaintings = gallery ? paintings.filter((p) => p.galleryID === gallery.galleryId) : [];

  return (
    <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[18rem_minmax(0,1fr)_minmax(0,1.4fr)]">
      <aside className="flex min-h-0 flex-col border-base-300 bg-base-100 lg:border-r">
        <GalleryList galleries={galleries} selectedId={gallery?.galleryId ?? null} onSelect={setGallery} />
      </aside>

      {gallery ? (
        <>
          <section className="min-h-0 overflow-y-auto border-base-300 lg:border-r">
            <GalleryInfo gallery={gallery} paintingCount={galleryPaintings.length} />
          </section>
          <section className="flex min-h-0 flex-col" aria-label={`Paintings in ${gallery.galleryName}`}>
            <h2 className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wide opacity-60">Paintings</h2>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <PaintingTable
                paintings={galleryPaintings}
                columns={["thumb", "artist", "title", "year"]}
                defaultSort="title"
                sortable={["artist", "title", "year"]}
                onSelect={setPainting}
              />
            </div>
          </section>
        </>
      ) : (
        <section className="flex flex-col items-center justify-center gap-3 p-8 text-center opacity-60 lg:col-span-2">
          <BankIcon size={56} aria-hidden="true" />
          <p className="text-lg">Select a gallery to see its details and paintings.</p>
        </section>
      )}

      <PaintingDialog painting={painting} onClose={() => setPainting(null)} />
    </main>
  );
}
