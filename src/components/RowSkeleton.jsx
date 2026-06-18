import { Box, Skeleton } from "@mui/material";

// Skeleton placeholder for a horizontal card row (posters)
export default function RowSkeleton({ count = 6, variant = "media" }) {
  const isWide = variant === "collection" || variant === "genre";
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.75,
        px: { xs: 1, md: 2 },
        overflow: "hidden",
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Box
          key={i}
          sx={{
            flexShrink: 0,
            width: isWide
              ? { xs: 240, md: 320 }
              : { xs: 140, sm: 160, md: 175 },
          }}
        >
          <Skeleton
            variant="rounded"
            sx={{
              width: "100%",
              height: isWide ? 0 : "auto",
              aspectRatio: isWide ? "16/9" : "200/290",
              borderRadius: 2,
              bgcolor: "#141821",
            }}
          />
          {!isWide && (
            <>
              <Skeleton width="80%" height={16} sx={{ mt: 1, bgcolor: "#141821" }} />
              <Skeleton width="40%" height={12} sx={{ bgcolor: "#141821" }} />
            </>
          )}
        </Box>
      ))}
    </Box>
  );
}
