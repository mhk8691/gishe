import { useNavigate } from "react-router-dom";
import { Box, Typography, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LayersIcon from "@mui/icons-material/Layers";
import { useState } from "react";

import { img, toPersianDigits } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

// Card representing a movie collection — uses the collection backdrop.
// `collection` shape: { id, name, poster, backdrop, partsCount? }
export default function CollectionCard({ collection }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [toast, setToast] = useState("");
  if (!collection) return null;

  const saved = isFavorite("collection", collection.id);
  const goTo = () => navigate(`/collection/${collection.id}`);

  const handleSave = (e) => {
    e.stopPropagation();
    toggleFavorite({
      id: collection.id,
      type: "collection",
      title: collection.name,
      poster: collection.backdrop || collection.poster,
      rating: 0,
      date: "",
    });
    setToast(saved ? "از لیست حذف شد" : "به لیست اضافه شد");
  };

  const bg = collection.backdrop || collection.poster;

  return (
    <Box onClick={goTo} sx={{ width: "100%", position: "relative" }}>
      <Box
        sx={{
          position: "relative",
          borderRadius: "13px",
          overflow: "hidden",
          aspectRatio: "16 / 9",
          cursor: "pointer",
          bgcolor: "#141821",
          transition: "transform .25s",
          "&:hover": { transform: "translateY(-4px)" },
          "&:hover .save-btn": { opacity: 1 },
        }}
      >
        {bg ? (
          <Box
            component="img"
            src={img(bg, "w500")}
            alt={collection.name}
            loading="lazy"
            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "grid",
              placeItems: "center",
              color: "#555",
            }}
          >
            <LayersIcon />
          </Box>
        )}

        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "70%",
            background:
              "linear-gradient(to top, rgba(0,0,0,.85), transparent)",
            pointerEvents: "none",
          }}
        />

        {/* parts count chip */}
        {collection.partsCount ? (
          <Box
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              bgcolor: "rgba(0,0,0,.7)",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
              px: 1,
              py: 0.3,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <LayersIcon sx={{ fontSize: 13 }} />
            {toPersianDigits(collection.partsCount)} فیلم
          </Box>
        ) : null}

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
          {saved ? <FavoriteIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
        </IconButton>

        <Box sx={{ position: "absolute", bottom: 0, right: 0, left: 0, p: 1.5 }}>
          <Typography
            className="line-clamp-2"
            sx={{ fontWeight: 800, fontSize: 15, color: "#fff" }}
          >
            {collection.name}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
