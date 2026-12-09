/**
 * About Us modal.
 * @owner Tai
 * Props
 * - open: whether the dialog is shown
 * - onClose(): called when the dialog closes (Close buttons, Escape, or backdrop click)
 */

import { useEffect } from "react";
import {
	ArrowSquareOutIcon,
	BankIcon,
	DatabaseIcon,
	GithubLogoIcon,
	HeartIcon,
	ImageIcon,
	PaletteIcon,
	XIcon,
} from "@phosphor-icons/react";

const REPO_URL = "https://github.com/JSenk347/adv-web-a2";

const FEATURES = [
	{ icon: BankIcon, title: "Galleries", description: "See each gallery's details, location on a map, and paintings." },
	{ icon: PaletteIcon, title: "Artists", description: "See each artist's details and paintings." },
	{ icon: ImageIcon, title: "Paintings", description: "Filter paintings by title, artist, gallery, genre, or year." },
	{ icon: HeartIcon, title: "Favorites", description: "Save galleries, artists, and paintings to come back to." },
];

const TECHNOLOGIES = ["React", "React Router", "Tailwind CSS", "daisyUI", "Leaflet", "Phosphor Icons", "Vite", "Vercel"];

const TEAM = [
	{ name: "Jordan Senko", github: "JSenk347" },
	{ name: "Tai Shishiba", github: "tai-shis" },
];

function Section({ title, children }) {
	return (
		<section className="flex flex-col gap-2">
			<h2 className="text-xl font-bold tracking-wide text-base-content">{title}</h2>
			{children}
		</section>
	);
}

function AboutDialog({ open, onClose }) {
	useEffect(() => {
		const dialog = document.querySelector("#about-modal");
		if (open && !dialog.open) {
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}, [open]);

	return (
		<dialog id="about-modal" className="modal" onClose={onClose}>
			<div className="modal-box flex max-w-2xl flex-col p-0 gap-2">
				<header className="relative px-6 pt-6 pb-4 pr-14">
					<h2 className="text-2xl font-bold">About The Art Dashboard</h2>
					<p className="mt-1 text-base-content/70">
						A react app for exploring art: browse galleries, artists, and paintings, and keep a list of favorites.
					</p>
					<form method="dialog">
						<button className="btn btn-circle rounded-md btn-sm absolute top-4 right-4">
							<XIcon size={18} />
						</button>
					</form>
				</header>

				<div className="flex min-h-0 flex-col gap-6 overflow-y-auto px-6 pb-6">
					<Section title="What Is There To Do?">
						<ul className="grid gap-4 sm:grid-cols-2">
							{FEATURES.map(({ icon: Icon, title, description }) => (
								<li key={title} className="flex gap-2 text-sm">
									<Icon size={20} className="shrink-0 text-primary" />
									<div>
										<p className="font-semibold">{title}</p>
										<p className="text-base-content/70">{description}</p>
									</div>
								</li>
							))}
						</ul>
					</Section>

					<Section title="Built With">
						<ul className="flex flex-wrap gap-x-2 text-sm">
							{TECHNOLOGIES.map((name) => (
								<li key={name}>{name}</li>
							))}
						</ul>
					</Section>

					<Section title="Data Source">
						<p className="flex gap-2 text-sm">
							<DatabaseIcon size={20} className="shrink-0 text-primary" />
							<span>
								Gallery, artist, and painting data lives in a Supabase database and is read with the Supabase
								JavaScript client.
							</span>
						</p>
					</Section>

					<Section title="Team" >
						<ul className="grid text-sm grid-cols-2 w-full">
							{TEAM.map(({ name, github }) => (
								<li key={github}>
									<p className="font-semibold">{name}</p>
									<a className="link link-hover text-base-content/70" href={`https://github.com/${github}`} target="_blank" rel="noreferrer">
										@{github}
									</a>
								</li>
							))}
						</ul>
					</Section>
				</div>

				<footer className="flex items-center justify-between gap-3 border-t border-base-300 px-6 py-4">
					<a className="link link-hover inline-flex items-center gap-2 text-sm" href={REPO_URL} target="_blank" rel="noreferrer">
						GitHub Repository
						<ArrowSquareOutIcon size={14} />
					</a>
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

export { AboutDialog };
