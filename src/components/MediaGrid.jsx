import { Box, Grid, Pagination, PaginationItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import MediaCard from "./MediaCard";

// Responsive grid of media cards with pagination footer.
// `items`: normalized media items [{id,type,title,...}]
export default function MediaGrid({ items = [], page = 1, totalPages = 1, onPage }) {
  return (
    <Box>
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid
            item
            key={`${item.type}-${item.id}`}
            xs={6}
            sm={4}
            md={3}
            lg={2}
            xl={2}
          >
            <MediaCard item={item} />
          </Grid>
        ))}
      </Grid>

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
