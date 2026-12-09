/**
 * Shared painting table used by Gallery, Artist and Painting Filter views.
 * @owner Tai
 * Props
 * - paintings: painting[]
 * - columns: ids from COLUMNS, in display order
 * - defaultSort: column id to sort by initially (ascending)
 * - sortable: column ids whose headers can be clicked to sort
 * - onSelect(painting): called when a row is clicked or activated with Enter
 */

// stuff could still be styled later better

import { useEffect, useRef, useState } from "react";
import { CaretDownIcon, CaretUpIcon, CaretUpDownIcon } from "@phosphor-icons/react";
import { PaintingImage } from "./PaintingImage.jsx";
import { artistName } from "../utils/painting.js";
import { paintingImg, preloadImage } from "../utils/images.js";

const PRELOAD_DEBOUNCE_MS = 100;

// interface for columns: what we render, as well as what we are sorting by 
const COLUMNS = {
  thumb: {
    label: "",
    render: (p) => (
      <PaintingImage painting={p} size="w_100" square className="size-10 rounded object-cover" />
    ),
  },
  artist: {
    label: "Artist",
    render: (p) => artistName(p.artist),
    sortValue: (p) => artistName(p.artist),
  },
  title: { label: "Title", render: (p) => p.title, sortValue: (p) => p.title },
  year: { label: "Year", render: (p) => p.yearOfWork, sortValue: (p) => p.yearOfWork },
  gallery: {
    label: "Gallery",
    render: (p) => p.gallery?.galleryName,
    sortValue: (p) => p.gallery?.galleryName,
  },
  medium: { label: "Medium", render: (p) => p.medium, sortValue: (p) => p.medium },
  size: {
    label: "Size",
    render: (p) => (p.width && p.height ? `${p.width} × ${p.height}` : ""),
  },
};

export function PaintingTable({
  paintings,
  columns,
  defaultSort = "title",
  sortable = [],
  onSelect,
}) {
  const [sort, setSort] = useState({ key: defaultSort, dir: "asc" });
  const [sortedPaintings, setSortedPaintings] = useState(paintings);

  /* If key is the same, toggle direction, otherwise change key with asc */
  function toggleSort(key) {
    setSort((s) =>
      s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" },
    );
  }

  // Debounced preloading of the image so the dialog isn't choppy
  const preloadTimer = useRef(null);

  function preloadDebounce(painting) {
    clearTimeout(preloadTimer.current);
    preloadTimer.current = setTimeout(
      () => preloadImage(paintingImg(painting.imageFileName, "w_500")),
      PRELOAD_DEBOUNCE_MS,
    );
  }

  function cancelPreload() {
    clearTimeout(preloadTimer.current);
  }

  function handleKeyDown(e, painting) {
    if (e.key === "Enter") {
      onSelect?.(painting);
    }
  }

  useEffect(() => {
    const sorted = paintings.toSorted((a, b) => {
      const sign = sort.dir === "asc" ? 1 : -1;
      const aValue = COLUMNS[sort.key].sortValue?.(a) ?? "";
      const bValue = COLUMNS[sort.key].sortValue?.(b) ?? "";

      if (aValue === bValue) {
        return 0;
      }

      if (typeof aValue == "number" && typeof bValue == "number") {
        return sign * (aValue - bValue);
      }

      return sign * String(aValue).localeCompare(String(bValue));
    })

    setSortedPaintings(sorted);
  }, [paintings, sort]);

  return (
    <table className="table table-sm table-zebra table-pin-rows">
      <thead>
        <tr>
          {columns.map((id) => {
            const active = sort.key === id;
            const label = COLUMNS[id].label;
            if (!sortable.includes(id)) return <th key={id}>{label}</th>;
            return (
              <th
                key={id}
                aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
              >
                <button type="button" className="flex items-center gap-1 cursor-pointer" onClick={() => toggleSort(id)}>
                  {label}
                  <span aria-hidden="true" className={active ? "" : "opacity-50"}>
                    {!active ? (
                      <CaretUpDownIcon size={14} />
                    ) : sort.dir === "asc" ? (
                      <CaretUpIcon size={14} />
                    ) : (
                      <CaretDownIcon size={14} />
                    )}
                  </span>
                </button>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {sortedPaintings.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="text-center opacity-60">
              No paintings
            </td>
          </tr>
        ) : (
          sortedPaintings.map((p) => (
            <tr
              key={p.paintingID}
              tabIndex={0}
              className="hover cursor-pointer"
              onClick={() => onSelect(p)}
              onKeyDown={(e) => handleKeyDown(e, p)}
              onPointerEnter={() => preloadDebounce(p)}
              onPointerLeave={cancelPreload}
              onFocus={() => preloadDebounce(p)}
            >
              {columns.map((id) => (
                <td key={id}>{COLUMNS[id].render(p)}</td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
