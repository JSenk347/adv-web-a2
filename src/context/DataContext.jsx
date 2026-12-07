/**
 * Loads all data once at startup and shares it.
 * @owner Jordan
 * useData() → { galleries, artists, genres, paintings, loading, error }  (see CONTRACT.md)
 */
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const DataContext = createContext(null);

const PAINTINGS = "*, artist:artists(*), gallery:galleries(*), paintinggenres(genre:genres(*))";

async function fetchAll(table, select = "*") {
  const { data, error } = await supabase.from(table).select(select);
  if (error) throw error;
  return data;
}

export function DataProvider({ children }) {
  const [state, setState] = useState({
    galleries: [], artists: [], genres: [], paintings: [], loading: true, error: null,
  });

  useEffect(() => {
    Promise.all([
      fetchAll("galleries"),
      fetchAll("artists"),
      fetchAll("genres"),
      fetchAll("paintings", PAINTINGS),
    ])
      .then(([galleries, artists, genres, rows]) => {
        // flatten the join table into genres: [{...genre row}]
        const paintings = rows.map(({ paintinggenres, ...p }) => ({
          ...p,
          genres: paintinggenres.map((pg) => pg.genre),
        }));
        setState({ galleries, artists, genres, paintings, loading: false, error: null });
      })
      .catch((error) => setState((s) => ({ ...s, loading: false, error })));
  }, []);

  return <DataContext value={state}>{children}</DataContext>;
}

export const useData = () => useContext(DataContext);
