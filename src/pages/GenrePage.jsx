import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import MediaGrid from "../components/MediaGrid";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";

import {
  discoverMovies,
  discoverTV,
  getMovieGenres,
  getTVGenres,
  normalizeMedia,
} from "../api/tmdb";

// Lists all movies or tv shows for a given genre.
export default function GenrePage() {
  const { type, id } = useParams(); // type: movie|tv, id: genre id
  const [params, setParams] = useSearchParams();
  const page = parseInt(params.get("page") || "1", 10);

  const [data, setData] = useState({ items: [], totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [genreName, setGenreName] = useState("");

  // Resolve genre name from id
  useEffect(() => {
    const getter = type === "tv" ? getTVGenres : getMovieGenres;
    getter()
      .then((d) => {
        const g = (d.genres || []).find((x) => String(x.id) === String(id));
        setGenreName(g?.name || "");
      })
      .catch(() => {});
  }, [type, id]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const fetcher = type === "tv" ? discoverTV : discoverMovies;
    fetcher(id, page)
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
  }, [type, id, page]);

  const setPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
  };

  const typeLabel = type === "tv" ? "سریال‌های" : "فیلم‌های";

  return (
    <PageContainer>
      <Typography variant="h4" sx={{ fontWeight: 900, my: 3 }}>
        {typeLabel} {genreName ? `ژانر ${genreName}` : ""}
      </Typography>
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
