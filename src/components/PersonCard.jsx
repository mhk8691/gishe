import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { img } from "../api/tmdb";

// Circular portrait card for an actor/person.
// `person` shape: { id, name, profile, knownFor }
export default function PersonCard({ person }) {
  const navigate = useNavigate();
  if (!person) return null;

  const goTo = () => navigate(`/person/${person.id}`);

  return (
    <Box
      onClick={goTo}
      sx={{
        cursor: "pointer",
        textAlign: "center",
        width: "100%",
        "&:hover .pp-img": {
          transform: "scale(1.05)",
          borderColor: "primary.main",
        },
      }}
    >
      <Box
        className="pp-img"
        sx={{
          mx: "auto",
          width: { xs: 110, sm: 130 },
          height: { xs: 110, sm: 130 },
          borderRadius: "50%",
          overflow: "hidden",
          border: "3px solid #2D303D",
          transition: "transform .3s, border-color .3s",
          bgcolor: "#141821",
        }}
      >
        {person.profile ? (
          <Box
            component="img"
            src={img(person.profile, "w185")}
            alt={person.name}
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
              fontSize: 30,
            }}
          >
            👤
          </Box>
        )}
      </Box>
      <Typography
        className="line-clamp-2"
        sx={{
          mt: 1.2,
          fontSize: 13.5,
          fontWeight: 700,
          minHeight: 38,
          
        }}
      >
        {person.name}
      </Typography>
      {person.knownFor ? (
        <Typography
          className="line-clamp-2"
          sx={{ fontSize: 11, color: "text.secondary", mt: 0.3, px: 1 }}
        >
          {person.knownFor}
        </Typography>
      ) : null}
    </Box>
  );
}
