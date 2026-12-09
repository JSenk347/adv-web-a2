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

export { artistName, dominantColors };
