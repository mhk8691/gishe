import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { toPersianDigits } from "../api/tmdb";

// Image-style genre card with a "N+" count badge. Clicking navigates to the
// genre page (movies or tv). No "view all" link is associated with it.
// `genre` shape: { id, name, count?, type }
export default function GenreCard({ genre }) {
  const navigate = useNavigate();
  if (!genre) return null;

  const goTo = () => navigate(`/genre/${genre.type}/${genre.id}`);

  return (
    <Box
      onClick={goTo}
      sx={{
        cursor: "pointer",
        position: "relative",
        borderRadius: "13px",
        overflow: "hidden",
        aspectRatio: "16 / 10",
        bgcolor: "#1F2A3A",
        transition: "transform .25s",
        "&:hover": { transform: "translateY(-4px)" },
        "&:hover .overlay": { opacity: 0.85 },
      }}
    >
      {/* Decorative gradient background unique per genre id */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${genreColor(genre.id)[0]}, ${
            genreColor(genre.id)[1]
          })`,
        }}
      />
      <Box
        className="overlay"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,.8), rgba(0,0,0,.15))",
          opacity: 0.9,
          transition: "opacity .25s",
        }}
      />

      {/* Count badge */}
      {genre.count ? (
        <Box
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            bgcolor: "#0950CD",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            px: 1,
            py: 0.3,
            borderRadius: 2,
            direction: "ltr",
          }}
        >
          {toPersianDigits(genre.count)}+
        </Box>
      ) : null}

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 16, sm: 19 },
            fontWeight: 800,
            color: "#fff",
            textShadow: "0 2px 8px rgba(0,0,0,.7)",
            textAlign: "center",
            px: 1,
          }}
        >
          {genre.name}
        </Typography>
      </Box>
    </Box>
  );
}

// Deterministic two-color gradient per genre id
function genreColor(id) {
  const palette = [
    ["#3a1c71", "#d76d77"],
    ["#0f2027", "#2c5364"],
    ["#41295a", "#2F0743"],
    ["#16222A", "#3A6073"],
    ["#480048", "#C04848"],
    ["#1a2980", "#26d0ce"],
    ["#360033", "#0b8793"],
    ["#5f2c82", "#49a09d"],
    ["#232526", "#414345"],
    ["#870000", "#190a05"],
    ["#1f4037", "#99f2c8"],
    ["#0F2027", "#203A43"],
  ];
  return palette[id % palette.length];
}
