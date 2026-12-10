/**
 * Favorites modal: favorite galleries, artists and paintings, each removable.
 * @owner Jordan
 * Props
 * - open: whether the dialog is shown
 * - onClose(): called when the dialog closes (Close buttons, Escape, or backdrop click)
 */

import { useEffect } from "react";
import { BankIcon, TrashIcon, XIcon } from "@phosphor-icons/react";
import { useFavorites } from "../context/FavoritesContext";
import { artistImg } from "../utils/images";
import { artistName } from "../utils/painting";
import { PaintingImage } from "./PaintingImage";

function Section({ title, items, empty, children }) {
	return (
		<section className="flex flex-col gap-2">
			<h2 className="text-xl font-bold tracking-wide text-base-content">
				{title} <span className="badge badge-ghost align-middle">{items.length}</span>
			</h2>
			{items.length === 0 ? (
				<p className="text-sm text-base-content/60">{empty}</p>
			) : (
				<ul className="flex flex-col gap-2">{items.map(children)}</ul>
			)}
		</section>
	);
}

function Item({ image, title, subtitle, onRemove }) {
	return (
		<li className="flex items-center gap-3 rounded-md bg-base-200 p-2">
			<div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded bg-base-300">
				{image}
			</div>
			<div className="min-w-0 flex-1">
				<p className="truncate font-semibold">{title}</p>
				<p className="truncate text-sm text-base-content/70">{subtitle}</p>
			</div>
			<button
				type="button"
				className="btn btn-ghost btn-sm btn-square"
				onClick={onRemove}
				aria-label={`Remove ${title} from favorites`}
				title="Remove"
			>
				<TrashIcon size={18} />
			</button>
		</li>
	);
}

function FavoritesDialog({ open, onClose }) {
	const { favorites, removeFavorite, clearFavorites, count } = useFavorites();

	useEffect(() => {
		const dialog = document.querySelector("#favorites-modal");
		if (open && !dialog.open) {
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}, [open]);

	return (
		<dialog id="favorites-modal" className="modal" onClose={onClose}>
			<div className="modal-box flex max-w-2xl flex-col p-0 gap-2">
				<header className="relative px-6 pt-6 pb-4 pr-14">
					<h2 className="text-2xl font-bold">Favorites</h2>
					<p className="mt-1 text-base-content/70">The galleries, artists, and paintings you have saved.</p>
					<form method="dialog">
						<button className="btn btn-circle rounded-md btn-sm absolute top-4 right-4">
							<XIcon size={18} />
						</button>
					</form>
				</header>

				<div className="flex min-h-0 flex-col gap-6 overflow-y-auto px-6 pb-6">
					<Section title="Galleries" items={favorites.galleries} empty="No favorite galleries yet.">
						{(g) => (
							<Item
								key={g.galleryId}
								image={<BankIcon size={24} className="text-primary" />}
								title={g.galleryName}
								subtitle={[g.galleryCity, g.galleryCountry].filter(Boolean).join(", ")}
								onRemove={() => removeFavorite("galleries", g.galleryId)}
							/>
						)}
					</Section>

					<Section title="Artists" items={favorites.artists} empty="No favorite artists yet.">
						{(a) => (
							<Item
								key={a.artistId}
								image={<img src={artistImg(a.artistId, "w_100")} alt="" className="size-full object-cover" />}
								title={artistName(a)}
								subtitle={a.nationality}
								onRemove={() => removeFavorite("artists", a.artistId)}
							/>
						)}
					</Section>

					<Section title="Paintings" items={favorites.paintings} empty="No favorite paintings yet.">
						{(p) => (
							<Item
								key={p.paintingID}
								image={<PaintingImage painting={p} size="w_100" square className="size-full object-cover" />}
								title={p.title}
								subtitle={[artistName(p.artist), p.yearOfWork].filter(Boolean).join(", ")}
								onRemove={() => removeFavorite("paintings", p.paintingID)}
							/>
						)}
					</Section>
				</div>

				<footer className="flex items-center justify-between gap-3 border-t border-base-300 px-6 py-4">
					<button type="button" className="btn btn-error btn-outline" onClick={clearFavorites} disabled={count === 0}>
						<TrashIcon size={18} />
						Empty Favorites
					</button>
					<form method="dialog">
						<button className="btn">Close</button>
					</form>
				</footer>
			</div>
			<form method="dialog" className="modal-backdrop">
				<button className="cursor-default" />
			</form>
		</dialog>
	);
}

export { FavoritesDialog };
