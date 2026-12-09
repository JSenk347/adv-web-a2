/**
 * Painting Filter view.
 * @owner Tai
 * Renders a filter form and a table of paintings that can be filtered by title, artist, gallery, genre, or year (less/greater).
 */
import { useState } from "react";
import { useData } from "../context/DataContext";
import { PaintingTable } from "../components/PaintingTable";
import { PaintingDialog } from "../components/PaintingDialog";
import { PaintingFilterForm } from "../components/PaintingFilterForm";

export default function PaintingFilterView() {
  const { paintings } = useData();
  const [painting, setPainting] = useState(null);
  const [filteredPaintings, setFilteredPaintings] = useState(paintings);

  return (
    <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="flex min-h-0 flex-col border-base-300 bg-base-100 lg:border-r">
        <PaintingFilterForm paintings={paintings} onFilter={setFilteredPaintings} />
      </aside>

      <section className="flex min-h-0 flex-col">
        <h2 className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wide opacity-60">
          Paintings ({filteredPaintings.length})
        </h2>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <PaintingTable
            paintings={filteredPaintings}
            columns={["thumb", "artist", "title", "year", "gallery", "medium", "size"]}
            defaultSort="year"
            sortable={["artist", "title", "gallery", "year"]}
            onSelect={setPainting}
          />
        </div>
      </section>

      <PaintingDialog painting={painting} onClose={() => setPainting(null)} />
    </main>
  );
}
