import { Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import TopPage from "./pages/TopPage";
import CategoryList from "./pages/CategoryList";
import GenrePage from "./pages/GenrePage";
import MovieDetail from "./pages/MovieDetail";
import TvDetail from "./pages/TvDetail";
import PersonDetail from "./pages/PersonDetail";
import CollectionDetail from "./pages/CollectionDetail";
import SearchResults from "./pages/SearchResults";
import Favorites from "./pages/Favorites";
import ActorsPage from "./pages/ActorsPage";
import CollectionsPage from "./pages/CollectionsPage";
import NotFound from "./pages/NotFound";

// Scrolls to top on every route change (including pagination / query changes)
function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <ScrollToTop />
      <Navbar />
      <Box component="main" sx={{ flex: 1, width: "100%" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/top" element={<TopPage />} />

          {/* Movies */}
          <Route path="/movies" element={<CategoryList kind="popular" type="movie" title="فیلم‌ها" />} />
          <Route path="/movies/new" element={<CategoryList kind="now_playing" type="movie" title="فیلم‌های جدید" />} />
          <Route path="/movies/upcoming" element={<CategoryList kind="upcoming" type="movie" title="به‌زودی" />} />

          {/* TV */}
          <Route path="/tv" element={<CategoryList kind="popular" type="tv" title="سریال‌ها" />} />
          <Route path="/tv/updated" element={<CategoryList kind="on_the_air" type="tv" title="سریال‌های بروز شده" />} />

          {/* People & Collections */}
          <Route path="/actors" element={<ActorsPage />} />
          <Route path="/collections" element={<CollectionsPage />} />

          {/* Genre */}
          <Route path="/genre/:type/:id" element={<GenrePage />} />

          {/* Details */}
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/tv/:id" element={<TvDetail />} />
          <Route path="/person/:id" element={<PersonDetail />} />
          <Route path="/collection/:id" element={<CollectionDetail />} />

          {/* Search & favorites */}
          <Route path="/search" element={<SearchResults />} />
          <Route path="/favorites" element={<Favorites />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      <Footer />
    </Box>
  );
}
