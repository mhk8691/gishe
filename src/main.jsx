import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";

import App from "./App.jsx";
import theme from "./theme/theme.js";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import "./index.css";
import { RTL } from "./RTL.js";

// Emotion cache with RTL plugin so MUI generates RTL-aware styles
const rtlCache = createCache({
  key: "muirtl",
  stylisPlugins: [rtlPlugin],
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RTL>

    <CacheProvider value={rtlCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </BrowserRouter>
      </ThemeProvider>
    </CacheProvider>
    </RTL>
  </StrictMode>
);
