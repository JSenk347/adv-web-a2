# COMP 4513 (Fall 2026)

### Assignment #2: Art Dashboard

## Overview

This repository contains the code for a React single-page app for browsing an art database of galleries, artists, paintings and genres. All data is loaded once at startup straight from a Supabase PostgreSQL database using the Supabase JS client, then shared across the app through React context. Users can browse galleries on a map, explore artists and their work, filter paintings by title, artist, gallery, genre or year, view painting details, and save favorite galleries, artists and paintings, which are kept in `localStorage`.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![daisyUI](https://img.shields.io/badge/daisyUI-5-5A0EF8?logo=daisyui&logoColor=white)
![Supabase](https://img.shields.io/badge/Database-Supabase-3FCF8E?logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

## Built With

**React** - UI library

**Vite** - Dev server and build tool

**Tailwind CSS + daisyUI** - Styling and UI components

**Leaflet / React Leaflet** - Gallery location maps

**Phosphor Icons** - Icons

**Supabase** - Cloud PostgreSQL database and query API

**Cloudinary** - Painting and artist images

**Vercel** - For deployment - [Hosted Site](https://adv-web-a2.vercel.app/)

## Views

| View | Description |
|---|---|
| Gallery View | Shown on load. List of galleries; selecting one shows its details, location map and paintings |
| Artist View | List of artists; selecting one shows their details, portrait and paintings |
| Painting Filter View | Filter all paintings by title, artist, gallery, genre, or year (before/after) |

Views are switched with the header buttons (the app keeps the current view in state; there is no URL routing). Clicking any painting opens a details dialog. The **Favorites** and **About** dialogs are opened from the header on every view.

## Project Files

| File | Description |
|---|---|
| `src/main.jsx` | Entry point. Wraps the app in the data and favorites providers |
| `src/App.jsx` | App shell: header, the current view, and the Favorites/About dialogs |
| `src/lib/supabase.js` | Creates the Supabase client from environment variables |
| `src/context/DataContext.jsx` | Loads all galleries, artists, genres and paintings once at startup and shares them via `useData()` |
| `src/context/FavoritesContext.jsx` | Stores favorite galleries, artists and paintings in `localStorage` and shares them via `useFavorites()` |
| `src/views/GalleryView.jsx` | Gallery list, selected gallery's details and map, and its paintings |
| `src/views/ArtistView.jsx` | Artist list, selected artist's details, and their paintings |
| `src/views/PaintingFilterView.jsx` | Filter form and table of matching paintings |
| `src/components/Header.jsx` | Top navigation bar |
| `src/components/GalleryList.jsx` | Selectable list of galleries, sorted by name |
| `src/components/GalleryInfo.jsx` | Gallery details panel with a favorite button |
| `src/components/GalleryMap.jsx` | Leaflet map centred on a gallery's location |
| `src/components/ArtistList.jsx` | Selectable list of artists, sorted by last name |
| `src/components/ArtistInfo.jsx` | Artist details panel with portrait and a favorite button |
| `src/components/PaintingTable.jsx` | Sortable painting table shared by all three views |
| `src/components/PaintingFilterForm.jsx` | Form for filtering paintings |
| `src/components/PaintingDialog.jsx` | Painting details modal |
| `src/components/PaintingImage.jsx` | Painting image from Cloudinary |
| `src/components/FavoritesDialog.jsx` | Favorites modal, with each favorite removable |
| `src/components/AboutDialog.jsx` | About Us modal |
| `src/components/Loading.jsx` | Loading animation shown until the data arrives |
| `src/utils/images.js` | Builds Cloudinary image URLs for paintings and artists |
| `src/utils/painting.js` | Painting helpers, including filtering |

## Running Locally

1. Clone the repo and run `npm install`.
2. Create a `.env` file in the project root (see `.env.example`):
   ```
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```
3. Run `npm run dev` and open the URL Vite prints.

## Testing

- [Vercel Hosting](#) <!-- TODO: add Vercel URL -->

## Credits

| Member | Work |
|---|---|
| Jordan | App shell, header, data and favorites contexts, Supabase client, Gallery View, gallery list/info/map, Favorites dialog, loading screen |
| Tai | Artist View, Painting Filter View, artist list/info, painting table, filter form, painting dialog, About dialog, image and painting helpers |

Painting and artist images are served from Cloudinary. Art data comes from the COMP 4513 art database.
