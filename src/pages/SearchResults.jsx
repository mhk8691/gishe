import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography, Grid, Chip, Stack } from "@mui/material";

import MediaCard from "../components/MediaCard";
import PersonCard from "../components/PersonCard";
import PageContainer from "../components/PageContainer";
import { Loader, EmptyState } from "../components/States";
import { searchMulti, normalizeMedia } from "../api/tmdb";

// Full search results page (movies, tv, people mixed).
export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";

  const [all, setAll] = useState({ media: [], people: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q.trim()) {
      setAll({ media: [], people: [] });
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    searchMulti(q, 1)
      .then((d) => {
        if (!active) return;
        const media = [];
        const people = [];
        (d.results || []).forEach((r) => {
          if (r.media_type === "movie" || r.media_type === "tv") {
            media.push(normalizeMedia(r));
          } else if (r.media_type === "person") {
            people.push({
              id: r.id,
              name: r.name,
              profile: r.profile_path,
              knownFor: (r.known_for || [])
                .slice(0, 2)
                .map((k) => k.title || k.name)
                .join("، "),
            });
          }
        });
        setAll({ media, people });
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [q]);

  const total = all.media.length + all.people.length;

  return (
    <PageContainer>
      <Box sx={{ my: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          نتایج جستجو برای: «{q}»
        </Typography>
        {!loading && (
          <Typography sx={{ color: "text.secondary", fontSize: 13, mt: 0.5 }}>
            {total} نتیجه یافت شد
          </Typography>
        )}
      </Box>

      {loading ? (
        <Loader label="در حال جستجو..." />
      ) : total === 0 ? (
        <EmptyState message={`نتیجه‌ای برای «${q}» یافت نشد.`} />
      ) : (
        <Stack spacing={5}>
          {all.media.length > 0 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                فیلم و سریال ({all.media.length})
              </Typography>
              <Grid container spacing={2}>
                {all.media.map((m) => (
                  <Grid item key={`${m.type}-${m.id}`} xs={6} sm={4} md={3} lg={2}>
                    <MediaCard item={m} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {all.people.length > 0 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                بازیگران ({all.people.length})
              </Typography>
              <Grid container spacing={2}>
                {all.people.map((p) => (
                  <Grid item key={`p-${p.id}`} xs={6} sm={3} md={2}>
                    <PersonCard person={p} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Stack>
      )}
    </PageContainer>
  );
}
