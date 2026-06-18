import { useEffect, useState } from "react";
import { Box, Typography, Button, Chip, Grid, Skeleton, IconButton, Snackbar } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import DetailRow from "../components/DetailRow";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";
import PersonCard from "../components/PersonCard";

import { img, backdrop, toPersianDigits } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";
import { normalizeMedia } from "../api/tmdb";

// Shared movie/tv detail page. `fetcher` returns the TMDB detail with credits,
// similar, recommendations, and videos appended.
export default function MediaDetail({ id, type, fetcher }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setShowTrailer(false);
    fetcher(id)
      .then((d) => active && setData(d))
      .catch((e) => active && setError(e))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id, fetcher]);

  if (loading) return <Loader label="در حال بارگذاری جزئیات..." />;
  if (error || !data)
    return <ErrorState message="اطلاعات این عنوان در دسترس نیست." />;

  const title = type === "movie" ? data.title : data.name;
  const date = type === "movie" ? data.release_date : data.first_air_date;
  const year = date ? new Date(date).getFullYear() : "";
  const saved = isFavorite(type, data.id);

  const cast = (data.credits?.cast || []).slice(0, 12).map((c) => ({
    id: c.id,
    name: c.name,
    profile: c.profile_path,
    knownFor: c.character,
  }));

  const similar = (data.similar?.results || data.recommendations?.results || [])
    .filter((r) => r.poster_path)
    .slice(0, 18)
    .map((r) =>
      normalizeMedia({ ...r, media_type: type, title: r.title || r.name })
    );

  // Find an official YouTube trailer
  const trailer = (data.videos?.results || []).find(
    (v) =>
      v.site === "YouTube" &&
      ["Trailer", "Teaser"].includes(v.type) &&
      v.official
  ) || (data.videos?.results || []).find((v) => v.site === "YouTube");

  const handleSave = () => {
    toggleFavorite({
      id: data.id,
      type,
      title,
      poster: data.poster_path,
      rating: data.vote_average,
      date,
    });
    setToast(saved ? "از لیست حذف شد" : "به لیست اضافه شد");
  };

  return (
    <Box>
      {/* Backdrop header */}
      <Box
        sx={{
          position: "relative",
          height: { xs: 280, md: 440, lg: 520 },
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={backdrop(data.backdrop_path, "original")}
          alt={title}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
        {/* Top dim + bottom fade that blends into the page background
            while keeping the backdrop clearly visible. */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(3,3,3,.45) 0%, rgba(3,3,3,0) 28%, rgba(3,3,3,0) 55%, rgba(3,3,3,.85) 92%, #030303 100%)",
          }}
        />
      </Box>

      <PageContainer sx={{ mt: "-140px !important", position: "relative" }}>
        <Grid container spacing={3} sx={{ mt: 0 }}>
          {/* Poster */}
          <Grid item xs={6} sm={5} md={3} lg={2.4}>
            <Box
              component="img"
              src={img(data.poster_path, "w500")}
              alt={title}
              sx={{
                width: "100%",
                borderRadius: 3,
                boxShadow: "0 12px 40px rgba(0,0,0,.7)",
                border: "1px solid #2D303D",
                aspectRatio: "200/290",
                objectFit: "cover",
              }}
            />
          </Grid>

          {/* Info */}
          <Grid item xs={12} sm={7} md={9} lg={9.6}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
                <Chip
                  label={type === "movie" ? "فیلم" : "سریال"}
                  size="small"
                  sx={{ bgcolor: "primary.main", color: "#fff", fontWeight: 700 }}
                />
                {data.vote_average > 0 && (
                  <Chip
                    icon={<StarIcon sx={{ fontSize: 15, color: "#F5C518 !important" }} />}
                    label={toPersianDigits(data.vote_average.toFixed(1))}
                    size="small"
                    sx={{
                      bgcolor: "rgba(0,0,0,.5)",
                      color: "#F5C518",
                      fontWeight: 800,
                      direction: "ltr",
                    }}
                  />
                )}
                {year && (
                  <Chip
                    label={toPersianDigits(year)}
                    size="small"
                    sx={{ bgcolor: "rgba(255,255,255,.12)", fontWeight: 600 }}
                  />
                )}
                {type === "movie" && data.runtime ? (
                  <Chip
                    icon={<AccessTimeIcon sx={{ fontSize: 15 }} />}
                    label={`${toPersianDigits(data.runtime)} دقیقه`}
                    size="small"
                    variant="outlined"
                    sx={{ color: "text.secondary" }}
                  />
                ) : null}
                {type === "tv" && data.number_of_seasons ? (
                  <Chip
                    label={`${toPersianDigits(data.number_of_seasons)} فصل`}
                    size="small"
                    variant="outlined"
                    sx={{ color: "text.secondary" }}
                  />
                ) : null}
              </Box>

              <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.25 }}>
                {title}
              </Typography>
              {data.original_title && data.original_title !== title && (
                <Typography sx={{ color: "text.secondary", fontSize: 15 }}>
                  {data.original_title}
                </Typography>
              )}

              {/* Genres */}
              {data.genres?.length > 0 && (
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 0.5 }}>
                  {data.genres.map((g) => (
                    <Chip
                      key={g.id}
                      label={g.name}
                      size="small"
                      variant="outlined"
                      sx={{ borderColor: "#2D303D", color: "text.primary", fontSize: 12.5 }}
                    />
                  ))}
                </Box>
              )}

              {/* Overview */}
              {data.overview && (
                <Typography
                  sx={{
                    color: "rgba(249,249,249,.85)",
                    fontSize: 14.5,
                    lineHeight: 2,
                    mt: 1,
                    maxWidth: 760,
                  }}
                >
                  {data.overview}
                </Typography>
              )}

              {/* Actions */}
              <Box sx={{ display: "flex", gap: 1.5, mt: 1.5, flexWrap: "wrap" }}>
                {trailer && (
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<PlayCircleIcon />}
                    onClick={() => setShowTrailer(true)}
                    sx={{ px: 3, borderRadius: 3 }}
                  >
                    تماشای تریلر
                  </Button>
                )}
                <Button
                  variant={saved ? "contained" : "outlined"}
                  size="large"
                  startIcon={saved ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  onClick={handleSave}
                  sx={{
                    px: 3,
                    borderRadius: 3,
                    ...(saved && { bgcolor: "#ff437e", "&:hover": { bgcolor: "#e03068" } }),
                  }}
                >
                  {saved ? "در لیست شما" : "افزودن به لیست"}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Cast */}
        {cast.length > 0 && <DetailRow title="بازیگران" items={cast} />}

        {/* Similar */}
        {similar.length > 0 && <DetailRow title="آثار مشابه" items={similar} />}
      </PageContainer>

      {/* Trailer modal */}
      {showTrailer && trailer && (
        <Box
          onClick={() => setShowTrailer(false)}
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: "rgba(0,0,0,.92)",
            zIndex: 2000,
            display: "grid",
            placeItems: "center",
            p: 2,
          }}
        >
          <Box
            component="iframe"
            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
            title="تریلر"
            allow="autoplay; encrypted-media"
            allowFullScreen
            sx={{
              width: "100%",
              maxWidth: 900,
              aspectRatio: "16/9",
              border: "none",
              borderRadius: 2,
            }}
          />
        </Box>
      )}

      <Snackbar
        open={!!toast}
        autoHideDuration={1500}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{
          sx: { bgcolor: "#1F2A3A", color: "#F9F9F9", fontSize: 13, borderRadius: 2 },
        }}
      />
    </Box>
  );
}
