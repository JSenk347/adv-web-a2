/**
 * Selectable list of galleries, sorted by name.
 * @owner Jordan
 * Props
 * - galleries: gallery[]
 * - selectedId: galleryId of the selected gallery, or null
 * - onSelect(gallery): called when a gallery is clicked
 */
export default function GalleryList({ galleries, selectedId, onSelect }) {
  const sorted = galleries.toSorted((a, b) => a.galleryName.localeCompare(b.galleryName));

  return (
    <nav aria-label="Galleries" className="flex min-h-0 flex-col">
      <h2 className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wide opacity-60">
        Galleries ({galleries.length})
      </h2>
      <ul className="menu w-full flex-1 flex-nowrap overflow-y-auto">
        {sorted.map((g) => (
          <li key={g.galleryId}>
            <button
              type="button"
              className={g.galleryId === selectedId ? "menu-active" : ""}
              aria-current={g.galleryId === selectedId ? "true" : undefined}
              onClick={() => onSelect(g)}
            >
              <span className="flex flex-col items-start">
                <span>{g.galleryName}</span>
                <span className="text-xs opacity-60">
                  {[g.galleryCity, g.galleryCountry].filter(Boolean).join(", ")}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
