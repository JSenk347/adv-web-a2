/**
 * Details panel for one artist, with their portrait and an add/remove favorite button.
 * @owner Tai
 * Props
 * - artist: artist row
 */
import { ArrowSquareOutIcon, HeartIcon } from "@phosphor-icons/react";
import { useFavorites } from "../context/FavoritesContext";
import { artistImg } from "../utils/images";
import { artistName } from "../utils/painting";

const GENDERS = { M: "Male", F: "Female" };

function Detail({ label, description }) {
  return (
    <div className="flex gap-2">
      <span className="font-semibold">{label}</span>
      <span className="ml-auto">{description}</span>
    </div>
  );
}

export default function ArtistInfo({ artist }) {
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const isFavorite = favorites.artists.some((f) => f.artistId === artist.artistId);
  const name = artistName(artist);

  function toggleFavorite() {
    if (isFavorite) removeFavorite("artists", artist.artistId);
    else addFavorite("artists", artist);
  }

  return (
    <article className="flex flex-col gap-5 p-6">
      <div className="flex flex-wrap items-start gap-5">
        <img
          src={artistImg(artist.artistId)}
          alt={`Portrait of ${name}`}
          className="w-32 rounded object-cover"
        />
        <header className="min-w-0 flex-1">
          <h2 className="text-3xl font-bold leading-tight">{name}</h2>
          <p className="text-lg opacity-70">
            {artist.yearOfBirth}–{artist.yearOfDeath}
          </p>
        </header>
      </div>

      <div className="max-w-xs space-y-1 text-sm">
        <Detail label="Nationality" description={artist.nationality} />
        <Detail label="Gender" description={GENDERS[artist.gender] ?? artist.gender} />
      </div>

      {artist.details && <p className="leading-relaxed">{artist.details}</p>}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={`btn ${isFavorite ? "btn-error" : "btn-primary"}`}
          onClick={toggleFavorite}
        >
          <HeartIcon size={18} weight={isFavorite ? "fill" : "regular"} />
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
        {artist.artistLink && (
          <a className="btn btn-outline" href={artist.artistLink} target="_blank" rel="noreferrer">
            <ArrowSquareOutIcon size={18} />
            Read more about {name}
          </a>
        )}
      </div>
    </article>
  );
}
