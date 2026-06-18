import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography, Grid, Pagination } from "@mui/material";

import PersonCard from "../components/PersonCard";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";
import { getPopularPeople } from "../api/tmdb";

// Paginated list of popular actors.
export default function ActorsPage() {
  const [params, setParams] = useSearchParams();
  const page = parseInt(params.get("page") || "1", 10);
  const [people, setPeople] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getPopularPeople(page)
      .then((d) => {
        if (!active) return;
        setPeople(
          (d.results || []).map((p) => ({
            id: p.id,
            name: p.name,
            profile: p.profile_path,
            knownFor: (p.known_for || [])
              .slice(0, 2)
              .map((k) => k.title || k.name)
              .join("، "),
          }))
        );
        setTotalPages(d.total_pages || 1);
      })
      .catch((e) => active && setError(e))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [page]);

  const setPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
  };

  return (
    <PageContainer>
      <Typography variant="h4" sx={{ fontWeight: 900, my: 3 }}>
        بازیگران محبوب
      </Typography>
      {loading ? (
        <Loader label="در حال بارگذاری..." />
      ) : error ? (
        <ErrorState onRetry={() => setPage(page)} />
      ) : (
        <>
          <Grid container spacing={3}>
            {people.map((p) => (
              <Grid item key={p.id} xs={6} sm={4} md={3} lg={2}>
                <PersonCard person={p} />
              </Grid>
            ))}
          </Grid>
          {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <Pagination
                page={page}
                count={Math.min(totalPages, 500)}
                color="primary"
                onChange={(_, p) => setPage(p)}
              />
            </Box>
          )}
        </>
      )}
    </PageContainer>
  );
}
