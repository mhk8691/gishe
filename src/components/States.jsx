import { Box, CircularProgress, Typography, Button } from "@mui/material";

// Centered loading spinner
export function Loader({ label }) {
  return (
    <Box sx={{ display: "grid", placeItems: "center", py: 8, gap: 2 }}>
      <CircularProgress />
      {label && (
        <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
          {label}
        </Typography>
      )}
    </Box>
  );
}

// Error state with retry
export function ErrorState({ message = "خطا در دریافت اطلاعات", onRetry }) {
  return (
    <Box sx={{ display: "grid", placeItems: "center", py: 8, gap: 2, textAlign: "center" }}>
      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>{message}</Typography>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry}>
          تلاش مجدد
        </Button>
      )}
    </Box>
  );
}

// Empty state
export function EmptyState({ icon, message }) {
  return (
    <Box sx={{ display: "grid", placeItems: "center", py: 8, gap: 1.5, textAlign: "center" }}>
      {icon && <Box sx={{ color: "text.secondary", fontSize: 48 }}>{icon}</Box>}
      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>{message}</Typography>
    </Box>
  );
}
