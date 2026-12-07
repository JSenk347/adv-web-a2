/**
 * Top navigation bar.
 * @owner Jordan
 * Props: onFavorites, onAbout — App owns the dialog state.
 */
import { useLocation, useNavigate } from "react-router";
import { useFavorites } from "../context/FavoritesContext";

const VIEWS = [
  { to: "/artists", label: "Artists" },
  { to: "/paintings", label: "Paintings" },
  { to: "/", label: "Galleries" },
];

export default function Header({ onFavorites, onAbout }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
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
            disabled={pathname === to}
            aria-current={pathname === to ? "page" : undefined}
            onClick={() => navigate(to)}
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
