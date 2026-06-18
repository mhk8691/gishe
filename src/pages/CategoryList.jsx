import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import MediaGrid from "../components/MediaGrid";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";

import {
  getNowPlaying,
  getUpcomingMovies,
  getPopularMovies,
  getOnTheAirTV,
  getPopularTV,
  getTopRatedMovies,
  getTopRatedTV,
  normalizeMedia,
} from "../api/tmdb";

// Generic paginated list page for a movie/tv category.
// `kind` ∈ popular|now_playing|upcoming|on_the_air|top_rated ; `type` ∈ movie|tv
const FETCHERS = {
  movie: {
    popular: getPopularMovies,
    now_playing: getNowPlaying,
    upcoming: getUpcomingMovies,
    top_rated: getTopRatedMovies,
  },
  tv: {
    popular: getPopularTV,
    on_the_air: getOnTheAirTV,
    top_rated: getTopRatedTV,
  },
};

export default function CategoryList({ kind, type, title }) {
  const [params, setParams] = useSearchParams();
  const page = parseInt(params.get("page") || "1", 10);

  const [data, setData] = useState({ items: [], totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const fetcher = FETCHERS[type]?.[kind];
    if (!fetcher) {
      setError(new Error("unknown category"));
      setLoading(false);
      return;
    }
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
  }, [kind, type, page]);

  const setPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
  };

  return (
    <PageContainer>
      <Typography variant="h4" sx={{ fontWeight: 900, my: 3 }}>
        {title}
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
