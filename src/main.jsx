/**
 * Entry point.
 * @owner Jordan
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App";
import { DataProvider } from "./context/DataContext";
import { FavoritesProvider } from "./context/FavoritesContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <DataProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </DataProvider>
    </BrowserRouter>
  </StrictMode>,
);
