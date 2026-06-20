import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Grid, Chip, Button } from "@mui/material";

import MediaCard from "../components/MediaCard";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";
import { img, toPersianDigits, normalizeMedia } from "../api/tmdb";
import { getPersonDetail } from "../api/tmdb";

// Person/actor detail page: profile + bio + filmography.
export default function PersonDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getPersonDetail(id)
      .then((d) => active && setData(d))
      .catch((e) => active && setError(e))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader label="در حال بارگذاری..." />;
  if (error || !data)
    return <ErrorState message="اطلاعات این بازیگر در دسترس نیست." />;

  // Merge + dedupe movie + tv credits, sort by popularity
  const movies = (data.movie_credits?.cast || []).map((c) =>
    normalizeMedia({ ...c, media_type: "movie" })
  );
  const shows = (data.tv_credits?.cast || []).map((c) =>
    normalizeMedia({ ...c, media_type: "tv" })
  );
  const filmography = [...movies, ...shows]
    .filter((m) => m.poster)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 24);

  const knownFor = data.known_for_department || "";
  const age = data.birthday
    ? `${toPersianDigits(new Date().getFullYear() - new Date(data.birthday).getFullYear())} سال`
    : "";

  return (
    <PageContainer>
      <Grid container spacing={4} sx={{ mt: 3 }}>
        {/* Profile photo */}
        <Grid item xs={12} sm={4} md={3}>
          <Box
            component="img"
            src={img(data.profile_path, "w500")}
            alt={data.name}
            sx={{
              width: "100%",
              maxWidth: 300,
              mx: "auto",
              display: "block",
              borderRadius: 4,
              boxShadow: "0 10px 30px rgba(0,0,0,.6)",
              border: "1px solid #2D303D",
              aspectRatio: "2/3",
              objectFit: "cover",
            }}
          />
        </Grid>

        {/* Bio */}
        <Grid item xs={12} sm={8} md={9}>
          <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
            {data.name}
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
            {knownFor && (
              <Chip label={`شناخته‌شده برای: ${knownFor}`} size="small" sx={{ bgcolor: "primary.main", color: "#fff" }} />
            )}
            {data.place_of_birth && (
              <Chip label={data.place_of_birth} size="small" variant="outlined" sx={{ color: "text.secondary" }} />
            )}
            {age && (
              <Chip label={age} size="small" variant="outlined" sx={{ color: "text.secondary" }} />
            )}
          </Box>

          {data.biography && (
            <Typography sx={{ color: "rgba(249,249,249,.85)", fontSize: 14.5, lineHeight: 2, maxWidth: 720 }}>
              {data.biography}
            </Typography>
          )}
          {!data.biography && (
            <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
              بیوگرافی این بازیگر به زبان فارسی موجود نیست.
            </Typography>
          )}
        </Grid>
      </Grid>

      {/* Filmography */}
      {filmography.length > 0 && (
        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
            فیلم‌شناسی
          </Typography>
          <Grid container spacing={2}>
            {filmography.map((m) => (
              <Grid item key={`${m.type}-${m.id}`}   sx={{
        width: {
          xs: '50%',   
          sm: '33.33%', 
          md: '18%',   // 5 تا
        },
      }}>
                <MediaCard item={m} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </PageContainer>
  );
}
