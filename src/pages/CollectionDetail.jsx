import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Grid, Button, Chip, IconButton, Snackbar } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LayersIcon from "@mui/icons-material/Layers";

import MediaCard from "../components/MediaCard";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";
import { img, backdrop, toPersianDigits, normalizeMedia } from "../api/tmdb";
import { getCollectionDetail } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

// Collection detail page: backdrop header + grid of all movies in the collection.
export default function CollectionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getCollectionDetail(id)
      .then((d) => active && setData(d))
      .catch((e) => active && setError(e))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader label="در حال بارگذاری کالکشن..." />;
  if (error || !data)
    return <ErrorState message="این کالکشن در دسترس نیست." />;

  const parts = (data.parts || []).map((p) =>
    normalizeMedia({ ...p, media_type: "movie" })
  );
  const saved = isFavorite("collection", data.id);

  const handleSave = () => {
    toggleFavorite({
      id: data.id,
      type: "collection",
      title: data.name,
      poster: data.backdrop_path || data.poster_path,
      rating: 0,
      date: "",
    });
    setToast(saved ? "از لیست حذف شد" : "به لیست اضافه شد");
  };

  return (
    <Box>
      {/* Backdrop header */}
      <Box
        sx={{
          position: "relative",
          height: { xs: 260, md: 400 },
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={backdrop(data.backdrop_path, "original")}
          alt={data.name}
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
              "linear-gradient(to bottom, rgba(3,3,3,.4) 0%, rgba(3,3,3,0) 30%, rgba(3,3,3,0) 55%, rgba(3,3,3,.85) 92%, #030303 100%)",
          }}
        />
        <PageContainer
          sx={{
            mt: "0 !important",
            position: "absolute",
            bottom: 0,
            right: 0,
            left: 0,
          }}
        >
          <Chip
            icon={<LayersIcon sx={{ fontSize: 16 }} />}
            label="کالکشن"
            sx={{ mb: 1, bgcolor: "primary.main", color: "#fff", fontWeight: 700 }}
          />
          <Typography variant="h4" sx={{ fontWeight: 900, textShadow: "0 4px 16px rgba(0,0,0,.7)" }}>
            {data.name}
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14, mt: 0.5 }}>
            {toPersianDigits(parts.length)} فیلم در این کالکشن
          </Typography>
        </PageContainer>
      </Box>

      <PageContainer sx={{ mt: 3 }}>
        {data.overview && (
          <Typography sx={{ color: "rgba(249,249,249,.85)", fontSize: 14.5, lineHeight: 2, mb: 3, maxWidth: 760 }}>
            {data.overview}
          </Typography>
        )}

        <Box sx={{ display: "flex", gap: 1.5, mb: 3 }}>
          <Button
            variant={saved ? "contained" : "outlined"}
            startIcon={saved ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            onClick={handleSave}
            sx={{
              borderRadius: 3,
              ...(saved && { bgcolor: "#ff437e", "&:hover": { bgcolor: "#e03068" } }),
            }}
          >
            {saved ? "در لیست شما" : "افزودن به لیست"}
          </Button>
          <Button
            variant="outlined"
            endIcon={<ArrowBackIosNewIcon />}
            onClick={() => navigate(-1)}
            sx={{ borderRadius: 3 }}
          >
            بازگشت
          </Button>
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
          فیلم‌های این کالکشن
        </Typography>
        <Grid container spacing={2}>
        <Grid container spacing={2}>
  {parts.map((m) => (
    <Grid
      item
      key={m.id}
      sx={{
        width: {
          xs: '50%',   
          sm: '33.33%', 
          md: '18%',   // 5 تا
        },
      }}
    >
      <MediaCard item={m} />
    </Grid>
  ))}
</Grid>
        </Grid>
      </PageContainer>

      <Snackbar
        open={!!toast}
        autoHideDuration={1500}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{ sx: { bgcolor: "#1F2A3A", color: "#F9F9F9", fontSize: 13, borderRadius: 2 } }}
      />
    </Box>
  );
}
