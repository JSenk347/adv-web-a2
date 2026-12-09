/**
 * Details panel for one gallery, with an add/remove favorite button.
 * @owner Jordan
 * Props
 * - gallery: gallery row
 * - paintingCount: number of paintings this gallery holds
 */
import { GlobeIcon, HeartIcon, MapPinIcon } from "@phosphor-icons/react";
import { useFavorites } from "../context/FavoritesContext";
import GalleryMap from "./GalleryMap";

export default function GalleryInfo({ gallery, paintingCount }) {
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const isFavorite = favorites.galleries.some((f) => f.galleryId === gallery.galleryId);
  const showNativeName = gallery.galleryNativeName && gallery.galleryNativeName !== gallery.galleryName;

  function toggleFavorite() {
    if (isFavorite) removeFavorite("galleries", gallery.galleryId);
    else addFavorite("galleries", gallery);
  }

  return (
    <article className="flex flex-col gap-5 p-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide opacity-60">{gallery.galleryCountry}</p>
        <h2 className="text-3xl font-bold leading-tight">{gallery.galleryName}</h2>
        {showNativeName && <p className="text-lg italic opacity-70">{gallery.galleryNativeName}</p>}
      </header>

      <div className="flex items-start gap-3">
        <MapPinIcon size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <address className="not-italic leading-snug">
          {gallery.galleryAddress && <span className="block">{gallery.galleryAddress}</span>}
          <span className="block opacity-70">
            {[gallery.galleryCity, gallery.galleryCountry].filter(Boolean).join(", ")}
          </span>
        </address>
      </div>

      <div className="stats stats-horizontal bg-base-200">
        <div className="stat py-3">
          <div className="stat-title">Paintings in collection</div>
          <div className="stat-value text-primary">{paintingCount}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={`btn ${isFavorite ? "btn-error" : "btn-primary"}`}
          onClick={toggleFavorite}
        >
          <HeartIcon size={18} weight={isFavorite ? "fill" : "regular"} />
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
        {gallery.galleryWebSite && (
          <a className="btn btn-outline" href={gallery.galleryWebSite} target="_blank" rel="noreferrer">
            <GlobeIcon size={18} />
            Visit website
          </a>
        )}
      </div>

      <GalleryMap gallery={gallery} />
    </article>
  );
}
