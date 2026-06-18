import { Link } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PageContainer from "../components/PageContainer";

export default function NotFound() {
  return (
    <PageContainer>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          py: 12,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 80, md: 120 },
            fontWeight: 900,
            color: "primary.main",
            lineHeight: 1,
          }}
        >
          ۴۰۴
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          صفحه مورد نظر یافت نشد
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
          آدرسی که دنبال آن بودید وجود ندارد یا حذف شده است.
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          startIcon={<HomeIcon />}
          sx={{ mt: 2, borderRadius: 3, px: 3 }}
        >
          بازگشت به خانه
        </Button>
      </Box>
    </PageContainer>
  );
}
