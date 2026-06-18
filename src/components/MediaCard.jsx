import { useNavigate } from "react-router-dom";
import { Box, Typography, Chip, IconButton, Tooltip, Snackbar } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useState } from "react";

import { img, toPersianDigits } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

// Portrait poster card for a movie or TV series.
// `item` shape: { id, type:'movie'|'tv', title, poster, rating, date, genreIds }
export default function MediaCard({ item }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [toast, setToast] = useState("");

  if (!item) return null;
  const saved = isFavorite(item.type, item.id);

  const goToDetail = () => navigate(`/${item.type}/${item.id}`);

  const handleSave = (e) => {
    e.stopPropagation();
    toggleFavorite({
      id: item.id,
      type: item.type,
      title: item.title,
      poster: item.poster,
      rating: item.rating,
      date: item.date,
    });
    setToast(saved ? "از لیست حذف شد" : "به لیست اضافه شد");
  };

  const year = item.date ? new Date(item.date).getFullYear() : "";

  return (
    <>
      <Box
        onClick={goToDetail}
        sx={{
          cursor: "pointer",
          width: "100%",
          position: "relative",
          borderRadius: "13px",
          overflow: "hidden",
          bgcolor: "#141821",
          transition: "transform .25s ease, box-shadow .25s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 10px 30px rgba(0,0,0,.6)",
            "& .save-btn": { opacity: 1 },
            "& .poster-img": { transform: "scale(1.06)" },
          },
        }}
      >
        {/* Poster with 200/290 aspect ratio (matches reference) */}
        <Box
          sx={{
            position: "relative",
            aspectRatio: "200 / 290",
            overflow: "hidden",
            bgcolor: "#0d1117",
          }}
        >
          {item.poster ? (
            <Box
              className="poster-img"
              component="img"
              src={img(item.poster, "w342")}
              alt={item.title}
              loading="lazy"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform .4s ease",
              }}
            />
          ) : (
            <Box
              sx={{
                width: "100%",
                height: "100%",
                display: "grid",
                placeItems: "center",
                color: "#555",
                fontSize: 12,
              }}
            >
              بدون پوستر
            </Box>
          )}

          {/* IMDB rating badge */}
          {item.rating > 0 && (
            <Chip
              icon={
                <StarIcon sx={{ fontSize: 14, color: "#F5C518 !important" }} />
              }
              label={toPersianDigits(item.rating.toFixed(1))}
              size="small"
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                bgcolor: "rgba(0,0,0,.78)",
                color: "#F5C518",
                fontWeight: 800,
                fontSize: 12,
                height: 24,
                direction: "ltr",
                "& .MuiChip-label": { px: 0.5 },
              }}
            />
          )}

          {/* Save button (revealed on hover) */}
          <IconButton
            className="save-btn"
            onClick={handleSave}
            sx={{
              position: "absolute",
              top: 6,
              left: 6,
              opacity: 0,
              transition: "opacity .2s",
              bgcolor: "rgba(0,0,0,.6)",
              color: saved ? "#ff437e" : "#fff",
              width: 32,
              height: 32,
              "&:hover": { bgcolor: "rgba(0,0,0,.85)" },
            }}
          >
            {saved ? (
              <FavoriteIcon sx={{ fontSize: 18 }} />
            ) : (
              <FavoriteBorderIcon sx={{ fontSize: 18 }} />
            )}
          </IconButton>

          {/* Bottom gradient for legibility (subtle, lower 22% only) */}
          <Box
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: "35%",
              background:
                "linear-gradient(to top, rgba(0,0,0,.65), transparent)",
              pointerEvents: "none",
            }}
          />
        </Box>

        {/* Title + year */}
        <Box sx={{ p: 1.1 }}>
          <Typography
            className="line-clamp-2"
            sx={{
              fontSize: 13.5,
              fontWeight: 700,
              lineHeight: 1.4,
              minHeight: 38,
              color: "text.primary",
            }}
          >
            {item.title}
          </Typography>
          {year ? (
            <Typography
              sx={{
                fontSize: 11.5,
                color: "text.secondary",
                mt: 0.3,
              }}
            >
              {toPersianDigits(year)}
            </Typography>
          ) : null}
        </Box>
      </Box>

      <Snackbar
        open={!!toast}
        autoHideDuration={1400}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{
          sx: {
            bgcolor: "#1F2A3A",
            color: "#F9F9F9",
            fontSize: 13,
            borderRadius: 2,
            justifyContent: "center",
            textAlign: "center",
          },
        }}
      />
    </>
  );
}
