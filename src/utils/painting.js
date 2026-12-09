/**
 * Painting helpers.
 * @owner Tai
 * TODO:
 * - applyFilter(paintings, filter): title / artist / gallery / genre / year
 */

/**
 * Parses a painting's jsonAnnotations into its dominant colours.
 * @param {object} painting - Painting with a raw jsonAnnotations JSON string.
 * @returns {{ web: string, name: string }[]} Empty when annotations are missing or invalid.
 */
function dominantColors(painting) {
  try {
    const annotations = JSON.parse(painting?.jsonAnnotations ?? "{}");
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
