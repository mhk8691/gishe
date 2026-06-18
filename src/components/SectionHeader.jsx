import { Link as RouterLink } from "react-router-dom";
import { Box, Typography, IconButton, Link } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

// Section title row matching the reference site layout:
// [Title ............ مشاهده همه →]
// In RTL the "more" link appears on the left (end), arrow points back.
export default function SectionHeader({ title, moreTo, icon }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: { xs: 1, md: 2 },
        mb: 2,
        mt: 5,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {icon && <Box sx={{ color: "secondary.main" }}>{icon}</Box>}
        <Typography
          variant="h5"
          component="h2"
          sx={{
            fontWeight: 800,
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              right: -10,
              top: "50%",
              transform: "translateY(-50%)",
              width: 4,
              height: "70%",
              bgcolor: "primary.main",
              borderRadius: 2,
            },
            pr: 1,
          }}
        >
          {title}
        </Typography>
      </Box>

      {moreTo && (
        <Link
          component={RouterLink}
          to={moreTo}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            color: "text.secondary",
            fontSize: 14,
            fontWeight: 600,
            transition: "color .2s",
            "&:hover": { color: "primary.main" },
          }}
        >
          مشاهده همه
          <ArrowBackIosNewIcon sx={{ fontSize: 14 }} />
        </Link>
      )}
    </Box>
  );
}

// Header variant without "more" link (used for genres row)
export function SectionHeaderPlain({ title, icon }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        px: { xs: 1, md: 2 },
        mb: 2,
        mt: 5,
      }}
    >
      {icon && <Box sx={{ color: "secondary.main" }}>{icon}</Box>}
      <Typography
        variant="h5"
        component="h2"
        sx={{
          fontWeight: 800,
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            right: -10,
            top: "50%",
            transform: "translateY(-50%)",
            width: 4,
            height: "70%",
            bgcolor: "primary.main",
            borderRadius: 2,
          },
          pr: 1,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}
