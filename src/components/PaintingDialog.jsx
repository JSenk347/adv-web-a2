/**
 * Painting details modal.
 * @owner Tai
 * Props
 * - painting: painting to show, or null when closed
 * - onClose(): called when the dialog closes (Close button, Escape, or backdrop click)
 */

import { useEffect, useState } from "react";
import { ArrowSquareOutIcon, HeartIcon, XIcon } from "@phosphor-icons/react";
import { PaintingImage } from "./PaintingImage";
import { useFavorites } from "../context/FavoritesContext";
import { artistName, dominantColors } from "../utils/painting";

function Detail({ label, description }) {
	if (!description) return null;

	return (
		<div className="flex flex-row gap-1">
			<span className="font-semibold mr-auto">{label}</span>
			<span className="font-normal ml-auto">{description}</span>
		</div>
	);
}

function PaintingDialog({ painting: selectedPainting, onClose }) {
	const [painting, setPainting] = useState(selectedPainting);
	if (selectedPainting && selectedPainting !== painting) {
		setPainting(selectedPainting);
	}

	const { favorites, addFavorite, removeFavorite } = useFavorites();
	const isFavorite = favorites.paintings.some((f) => f.paintingID === painting?.paintingID);

	function toggleFavorite() {
		if (isFavorite) {
			removeFavorite("paintings", painting.paintingID);
		} else {
			addFavorite("paintings", painting);
		}
	}

	useEffect(() => {
		const dialog = document.querySelector("#dialog-modal")
		if (selectedPainting && !dialog.open) {
			dialog.showModal();
		} else if (!selectedPainting && dialog.open) {
			dialog.close();
		}
	}, [selectedPainting]);

	const colors = painting ? dominantColors(painting) : [];
	const gallery = painting?.gallery;
	const location = [gallery?.galleryName, gallery?.galleryCity].filter(Boolean).join(", ");

	return (
		<dialog id="dialog-modal" className="modal" onClose={onClose}>
				<div className="modal-box w-6/10 max-w-5xl max-h-196">
          <form method="dialog">
            <button className="btn btn-circle rounded-md btn-sm absolute top-4 right-4">
              <XIcon size={18} />
            </button>
          </form>
					{painting && (
            <div className="grid gap-6 grid-cols-2">
              <div className="flex flex-col gap-4 self-start">
                <PaintingImage
                  painting={painting}
                  size="w_500"
                  className="w-full rounded object-contain"
                />

                {colors.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {colors.map((c) => (
                      <li
                        key={c.web}
                        title={c.name}
                        className="size-10 rounded border border-base-content/20"
                        style={{ backgroundColor: c.web }}
                      />
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col gap-4">
                <header>
                  <h2 className="text-2xl font-bold">{painting.title}</h2>
                  <p className="text-lg opacity-80">{artistName(painting.artist)}</p>
                </header>

                <div className="space-y-1 text-sm">
                  <Detail label="Year" description={painting.yearOfWork} />
                  <Detail label="Medium" description={painting.medium} />
                  <Detail label="Size" description={painting.width && painting.height && `${painting.width} × ${painting.height} cm`}/>
                  <Detail label="Gallery" description={location} />
                  <Detail label="Copyright" description={painting.copyrightText?.replaceAll("&copy;", "©")} />
                </div>

                {painting.description && <p className="text-sm">{painting.description}</p>}

                {(painting.museumLink || painting.wikiLink) && (
                  <div className="flex flex-wrap gap-4 text-sm">
                    {painting.museumLink && (
                      <a className="link inline-flex items-center gap-1" href={painting.museumLink} target="_blank" rel="noreferrer">
                        Museum page <ArrowSquareOutIcon size={14} />
                      </a>
                    )}
                    {painting.wikiLink && (
                      <a className="link inline-flex items-center gap-1" href={painting.wikiLink} target="_blank" rel="noreferrer">
                        Wikipedia <ArrowSquareOutIcon size={14} />
                      </a>
                    )}
                  </div>
                )}

                <div className="modal-action mt-auto">
                  <button
                    type="button"
                    className={`btn ${isFavorite ? "btn-error" : "btn-primary"}`}
                    onClick={toggleFavorite}
                  >
                    <HeartIcon size={18} weight={isFavorite ? "fill" : "regular"} />
                    {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                  </button>
                  <form method="dialog">
                    <button className="btn">Close</button>
                  </form>
                </div>
              </div>
            </div>
          )}
				</div>
			<form method="dialog" className="modal-backdrop">
				<button type="btn" className="cursor-default" />
			</form>
		</dialog>
	);
}

export { PaintingDialog };
