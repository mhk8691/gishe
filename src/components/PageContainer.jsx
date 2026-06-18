import { Box } from "@mui/material";

// Standard padded container for inner pages (with max width).
export default function PageContainer({ children, maxWidth = "lg", sx }) {
  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: 2, sm: 3, md: 4 },
        pb: 6,
        mx: "auto",
        maxWidth: (theme) => theme.breakpoints.values[maxWidth] || 1280,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
