import { Box, Pagination, PaginationItem } from "@mui/material";
import { Link } from "react-router-dom";

import MediaCard from "./MediaCard";

// Responsive media grid. 5 cards per row on desktop, as requested.
// Uses CSS grid with explicit column counts per breakpoint so we can hit
// exactly 5 columns on large screens (MUI's 12-col Grid can't divide evenly).
export default function MediaGrid({ items = [], page = 1, totalPages = 1, onPage }) {
  return (
    <Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
            lg: "repeat(5, 1fr)",
            xl: "repeat(5, 1fr)",
          },
          gap: 2,
        }}
      >
        {items.map((item) => (
          <Box key={`${item.type}-${item.id}`}>
            <MediaCard item={item} />
          </Box>
        ))}
      </Box>

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5, mb: 2 }}>
          <Pagination
            page={page}
            count={Math.min(totalPages, 500)}
            color="primary"
            size="large"
            onChange={(e, p) => onPage(p)}
            renderItem={(item) => (
              <PaginationItem
                component={Link}
                to={!onPage ? `?page=${item.page}` : undefined}
                {...item}
                sx={{ color: "text.primary" }}
              />
            )}
          />
        </Box>
      )}
    </Box>
  );
}
