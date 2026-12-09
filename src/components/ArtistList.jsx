/**
 * Selectable list of artists as "Last, First", sorted by last name.
 * @owner Tai
 * Props
 * - artists: artist[]
 * - selectedId: artistId of the selected artist, or null
 * - onSelect(artist): called when an artist is clicked
 */

function listName(artist) {
  return [artist.lastName, artist.firstName].filter(Boolean).join(", ");
}

export default function ArtistList({ artists, selectedId, onSelect }) {
  const sorted = artists.toSorted((a, b) => listName(a).localeCompare(listName(b)));

  return (
    <nav aria-label="Artists" className="flex min-h-0 flex-col">
      <h2 className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wide opacity-60">
        Artists ({artists.length})
      </h2>
      <ul className="menu w-full flex-1 flex-nowrap overflow-y-auto">
        {sorted.map((a) => (
          <li key={a.artistId}>
            <button
              type="button"
              className={a.artistId === selectedId ? "menu-active" : ""}
              aria-current={a.artistId === selectedId ? "true" : undefined}
              onClick={() => onSelect(a)}
            >
              {listName(a)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
