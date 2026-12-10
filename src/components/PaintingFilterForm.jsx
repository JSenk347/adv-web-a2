/**
 * Filter form for the Painting Filter view.
 * @owner Tai
 * Renders a form that allows the user to filter paintings by title, artist, gallery, genre, or year (less/greater).
 */
import { useState } from "react";
import { applyFilter, artistName } from "../utils/painting";

function uniqueById(items, idKey) {
  const byId = {};
  for (const item of items) {
    if (item) {
      byId[item[idKey]] = item;
    }
  }
  return Object.values(byId);
}

function FilterOption({ label, selected, onSelect, children }) {
  return (
    <div className="flex items-start gap-3">
      <label className="flex w-20 shrink-0 cursor-pointer items-center gap-2 pt-1.5">
        <input
          type="radio"
          name="filterBy"
          className="radio radio-sm"
          checked={selected}
          onChange={onSelect}
        />
        <span className={selected ? "font-medium" : "opacity-60"}>{label}</span>
      </label>
      <div className="flex min-w-0 flex-1 flex-col gap-2">{children}</div>
    </div>
  );
}

function PaintingFilterForm({ paintings, onFilter }) {
  const [filterBy, setFilterBy] = useState("");
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [gallery, setGallery] = useState("");
  const [genre, setGenre] = useState("");
  const [less, setLess] = useState("");
  const [greater, setGreater] = useState("");

  const artists = uniqueById(paintings.map((p) => p.artist), "artistId")
    .toSorted((a, b) => artistName(a).localeCompare(artistName(b)));
  const galleries = uniqueById(paintings.map((p) => p.gallery), "galleryId")
    .toSorted((a, b) => a.galleryName.localeCompare(b.galleryName));
  const genres = uniqueById(paintings.flatMap((p) => p.genres), "genreID")
    .toSorted((a, b) => a.genreName.localeCompare(b.genreName));

  function handleFilter(e) {
    e.preventDefault();
    switch (filterBy) {
      case "title":
        onFilter(applyFilter(paintings, "title", title));
        break;
      case "artist":
        onFilter(applyFilter(paintings, "artist", artist));
        break;
      case "gallery":
        onFilter(applyFilter(paintings, "gallery", gallery));
        break;
      case "genre":
        onFilter(applyFilter(paintings, "genre", genre));
        break;
      case "year":
        let result = paintings;
        if (less !== "") result = applyFilter(result, "year", less, "less");
        if (greater !== "") result = applyFilter(result, "year", greater, "greater");
        onFilter(result);
        break;
      default:
        onFilter(paintings);
    }
  }

  function handleClear() {
    setFilterBy("");
    setTitle("");
    setArtist("");
    setGallery("");
    setGenre("");
    setLess("");
    setGreater("");
    onFilter(paintings);
  }

  return (
    <form className="flex flex-col gap-4 p-4" onSubmit={handleFilter}>
      <h2 className="text-xs font-semibold uppercase tracking-wide opacity-60">Painting Filters</h2>

      <FilterOption label="Title" selected={filterBy === "title"} onSelect={() => setFilterBy("title")}>
        <input
          type="search"
          className="input input-sm w-full"
          disabled={filterBy !== "title"}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </FilterOption>

      <FilterOption label="Artist" selected={filterBy === "artist"} onSelect={() => setFilterBy("artist")}>
        <select
          className="select select-sm w-full"
          disabled={filterBy !== "artist"}
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
        >
          <option value="">Choose an artist</option>
          {artists.map((a) => (
            <option key={a.artistId} value={artistName(a)}>
              {artistName(a)}
            </option>
          ))}
        </select>
      </FilterOption>

      <FilterOption label="Gallery" selected={filterBy === "gallery"} onSelect={() => setFilterBy("gallery")}>
        <select
          className="select select-sm w-full"
          disabled={filterBy !== "gallery"}
          value={gallery}
          onChange={(e) => setGallery(e.target.value)}
        >
          <option value="">Choose a gallery</option>
          {galleries.map((g) => (
            <option key={g.galleryId} value={g.galleryName}>
              {g.galleryName}
            </option>
          ))}
        </select>
      </FilterOption>

      <FilterOption label="Genre" selected={filterBy === "genre"} onSelect={() => setFilterBy("genre")}>
        <select
          className="select select-sm w-full"
          disabled={filterBy !== "genre"}
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">Choose a genre</option>
          {genres.map((g) => (
            <option key={g.genreID} value={g.genreName}>
              {g.genreName}
            </option>
          ))}
        </select>
      </FilterOption>

      <FilterOption label="Year" selected={filterBy === "year"} onSelect={() => setFilterBy("year")}>
        <label className="input input-sm w-full">
          <span className="w-14 opacity-60">Less</span>
          <input
            type="number"
            disabled={filterBy !== "year"}
            value={less}
            min="0"
            onChange={(e) => setLess(e.target.value)}
          />
        </label>
        <label className="input input-sm w-full">
          <span className="w-14 opacity-60">Greater</span>
          <input
            type="number"
            disabled={filterBy !== "year"}
            value={greater}
            onChange={(e) => setGreater(e.target.value)}
            min="0"
          />
        </label>
      </FilterOption>

      <div className="flex gap-2">
        <button type="button" className="btn btn-sm flex-1" onClick={handleClear}>
          Clear
        </button>
        <button type="submit" className="btn btn-sm btn-primary flex-1" disabled={!filterBy}>
          Filter
        </button>
      </div>
    </form>
  );
}

export { PaintingFilterForm };
