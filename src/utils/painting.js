/**
 * Painting helpers.
 * @owner Tai
 * TODO:
 * - applyFilter(paintings, filter): title / artist / gallery / genre / year
 */

/**
 * Reads a painting's dominant colours from its jsonAnnotations.
 * @param {object} painting - Painting whose jsonAnnotations is an object (Supabase jsonb) or a JSON string.
 * @returns {{ web: string, name: string }[]} Empty when annotations are missing or invalid.
 */
function dominantColors(painting) {
  try {
    const raw = painting?.jsonAnnotations ?? {};
    const annotations = typeof raw === "string" ? JSON.parse(raw) : raw;
    return (annotations.dominantColors ?? []).map(({ web, name }) => ({ web, name }));
  } catch {
    return [];
  }
}

/**
 * Joins an artist's first and last name, skipping missing parts.
 * @param {object} artist - Artist with optional firstName and lastName.
 * @returns {string} Full name, or an empty string when both are missing.
 */
function artistName(artist) {
  return [artist?.firstName, artist?.lastName].filter(Boolean).join(" ");
}

/**
 * Applies a filter to a list of paintings.
 * @param {object[]} paintings
 * @param {string} filterBy ("title" | "artist" | "gallery" | "genre" | "year")
 * @param {string | number | null} filterValue (title, artistName, gallery, genre, year with less/greater)
 * @param {string} filterType ("less" | "greater" | "")
 * @returns
 */
function applyFilter(paintings, filterBy, filterValue, filterType) {
  switch(filterBy) {
    case "title":
      return paintings.filter(p => p.title.toLowerCase().includes(filterValue.toLowerCase()));
    case "artist":
      return paintings.filter(p => artistName(p.artist) === filterValue);
    case "gallery":
      return paintings.filter(p => p.gallery.galleryName === filterValue);
    case "genre":
      return paintings.filter(p => p.genres.some(g => g.genreName === filterValue));
    case "year":
      if (filterType === "less") {
        return paintings.filter(p => p.yearOfWork < filterValue);
      } else {
        return paintings.filter(p => p.yearOfWork >= filterValue);
      }
    default:
      return paintings;
  }
}

export { artistName, dominantColors, applyFilter };