import { Box, Typography, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

import MediaRow from "./MediaRow";

// A detail-page sub-row: title + optional "more" link + horizontal media list.
export default function DetailRow({ title, items, moreTo }) {
  if (!items?.length) return null;
  return (
    <Box sx={{ mt: 4 ,}}>
      <Box
        sx={{
          flexDirection:'row-reverse',
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1.5,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          {title}
        </Typography>
        {moreTo && (
          <Link
            component={RouterLink}
            to={moreTo}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              color: "text.secondary",
              fontSize: 13,
              fontWeight: 600,
              "&:hover": { color: "primary.main" },
            }}
          >
            مشاهده همه
            <ArrowBackIosNewIcon sx={{ fontSize: 13 }} />
          </Link>
        )}
      </Box>
      <MediaRow items={items} variant="media" />
    </Box>
  );
}
