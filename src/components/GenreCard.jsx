import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";

// TMDB genre IDs are stable — map them to English names directly
// so we don't rely on the fa-IR API response.
const GENRE_NAMES = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  // TV-only genres
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
};

const COLORS = [
  ["#1a1a2e", "#e94560"],
  ["#0f3460", "#533483"],
  ["#b5179e", "#7209b7"],
  ["#023e8a", "#0096c7"],
  ["#1b4332", "#52b788"],
  ["#7f5af0", "#2cb67d"],
  ["#e63946", "#f4a261"],
  ["#3a0ca3", "#4cc9f0"],
  ["#6a0572", "#ab83a1"],
  ["#d62828", "#f77f00"],
  ["#204051", "#84a9ac"],
  ["#2d6a4f", "#95d5b2"],
];

// genre shape: { id, name, type }
export default function GenreCard({ genre }) {
  const navigate = useNavigate();
  if (!genre) return null;

  const [c1, c2] = COLORS[genre.id % COLORS.length];
  const label = GENRE_NAMES[genre.id] || genre.name;

  return (
    <Box
      onClick={() => navigate(`/genre/${genre.type}/${genre.id}`)}
      sx={{
        width: "100%",
        aspectRatio: "16 / 9",
        borderRadius: "12px",
        cursor: "pointer",
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 0.25s, box-shadow 0.25s",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: `0 8px 24px ${c1}88`,
        },
      }}
    >
      <Typography
        sx={{
          color: "#fff",
          fontWeight: 800,
          fontSize: { xs: "0.95rem", sm: "1.1rem" },
          textAlign: "center",
          px: 1.5,
          userSelect: "none",
          textShadow: "0 1px 6px rgba(0,0,0,0.5)",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}
