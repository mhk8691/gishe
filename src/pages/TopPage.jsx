import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography, Tabs, Tab } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

import MediaGrid from "../components/MediaGrid";
import { Loader, ErrorState } from "../components/States";
import PageContainer from "../components/PageContainer";

import { getTopRatedMovies, getTopRatedTV, normalizeMedia } from "../api/tmdb";

// "250 Top" page with separate tabs for movies and series + pagination.
// Reads `?tab=movie|tv` and `?page=N` from the URL.
export default function TopPage() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "tv" ? "tv" : "movie";
  const page = parseInt(params.get("page") || "1", 10);

  const [data, setData] = useState({ items: [], totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const fetcher = tab === "tv" ? getTopRatedTV : getTopRatedMovies;
    fetcher(page)
      .then((d) => {
        if (!active) return;
        setData({
          items: (d.results || []).map(normalizeMedia),
          totalPages: d.total_pages || 1,
        });
      })
      .catch((e) => active && setError(e))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [tab, page]);

  const setTab = (newTab) => {
    const next = new URLSearchParams(params);
    next.set("tab", newTab);
    next.set("page", "1");
    setParams(next);
  };

  const setPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
  };

  return (
    <PageContainer>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, my: 3 }}>
        <EmojiEventsIcon sx={{ color: "#F5C518", fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 900 }}>
          ۲۵۰ اثر برتر IMDB
        </Typography>
      </Box>

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{
          borderBottom: "1px solid #1f2229",
          mb: 3,
          "& .MuiTab-root": { fontWeight: 700, fontSize: 15 },
        }}
      >
        <Tab value="movie" label="۲۵۰ فیلم برتر" />
        <Tab value="tv" label="۲۵۰ سریال برتر" />
      </Tabs>

      {loading ? (
        <Loader label="در حال بارگذاری..." />
      ) : error ? (
        <ErrorState onRetry={() => setPage(page)} />
      ) : (
        <MediaGrid
          items={data.items}
          page={page}
          totalPages={data.totalPages}
          onPage={setPage}
        />
      )}
    </PageContainer>
  );
}
