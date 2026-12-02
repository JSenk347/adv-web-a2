/**
 * Loads all data once at startup and shares it.
 * @owner Jordan
 * TODO:
 * - useData() → { galleries, artists, genres, paintings, loading, error }  (see CONTRACT.md)
 * - first: return hard-coded rows from sampleData.js so Tai can build against them
 * - then: one Supabase nested select (painting → artist, gallery, genres)
 * - handle loading and error
 */
