# Interface contract

Changing this contract needs agreement from both Jordan and Tai; update this file in the same PR.

```
// src/context/DataContext.jsx  (owner: Jordan)
useData() → { galleries, artists, genres, paintings, loading, error }
  painting = { ...all painting fields (camelCase, as in the CSVs),
               artist: {...artist row}, gallery: {...gallery row}, genres: [{...genre row}] }

// src/context/FavoritesContext.jsx  (owner: Jordan)
useFavorites() → { favorites: { galleries: [], artists: [], paintings: [] },
                   addFavorite(type, item), removeFavorite(type, id), clearFavorites(), count }
  // addFavorite shows a daisyUI toast; ignores duplicates

// src/utils/images.js  (owner: Tai)
paintingImg(imageFileName, size = "w_200", square = false)  // pads to 6 digits: String(n).padStart(6,"0")
artistImg(artistId, size = "w_255")

// src/components/PaintingTable.jsx  (owner: Tai)
<PaintingTable paintings={[]} columns={["thumb","artist","title","year","gallery","medium","size"]}
               defaultSort="title" sortable={["artist","title","year","gallery"]} onSelect={p => ...} />

// src/components/PaintingDialog.jsx  (owner: Tai)
<PaintingDialog painting={p | null} onClose={() => ...} />   // has its own "Add Favorite" button
```

## Folder layout

| File | Owner |
| --- | --- |
| `src/main.jsx`, `src/App.jsx` (providers, router, routes, dialog state) | Jordan |
| `src/lib/supabase.js` | Jordan |
| `src/context/DataContext.jsx`, `src/context/sampleData.js` (stub data) | Jordan |
| `src/context/FavoritesContext.jsx` | Jordan |
| `src/components/Header.jsx`, `Loading.jsx`, `FavoritesDialog.jsx` | Jordan |
| `src/views/GalleryView.jsx` | Jordan |
| `src/utils/images.js` | Tai |
| `src/components/PaintingTable.jsx`, `PaintingDialog.jsx`, `AboutDialog.jsx`, `PaintingFilterForm.jsx` | Tai |
| `src/views/ArtistView.jsx`, `src/views/PaintingFilterView.jsx` | Tai |

## Field name gotchas

- Exact CSV casing: `paintingID`, `artistID`, `galleryID`, `imageFileName`, `yearOfWork`; `artists.artistId`; `galleries.galleryId`; `genres.genreID`.
- Image file names are padded to 6 digits: `String(n).padStart(6, "0")`.
- Supabase needs a read (RLS) policy on each table, otherwise it returns `[]` with no error.
