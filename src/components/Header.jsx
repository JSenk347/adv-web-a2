/**
 * Top navigation bar.
 * @owner Jordan
 * Props: view, onNavigate(view), onFavorites, onAbout — App owns the view and dialog state.
 */
import { useFavorites } from "../context/FavoritesContext";

const VIEWS = [
  { to: "artists", label: "Artists" },
  { to: "paintings", label: "Paintings" },
  { to: "galleries", label: "Galleries" },
];

export default function Header({ view, onNavigate, onFavorites, onAbout }) {
  const { count } = useFavorites();

  return (
    <header className="navbar bg-base-200 shadow-sm gap-2 flex-wrap">
      <div className="flex-1 flex items-center gap-2">
        <img src="/favicon.svg" alt="" className="w-8 h-8" />
        <span className="text-xl font-bold">Art Dashboard</span>
      </div>
      <nav className="flex flex-wrap gap-2" aria-label="Main">
        {VIEWS.map(({ to, label }) => (
          <button
            key={to}
            className="btn btn-sm"
            disabled={view === to}
            aria-current={view === to ? "page" : undefined}
            onClick={() => onNavigate(to)}
          >
            {label}
          </button>
        ))}
        <button className="btn btn-sm" disabled={count === 0} onClick={onFavorites}>
          Favorites{count > 0 && ` (${count})`}
        </button>
        <button className="btn btn-sm" onClick={onAbout}>
          About
        </button>
      </nav>
    </header>
  );
}
