import { Link as RouterLink } from "react-router-dom";
import { Box, Typography, IconButton, Grid, Divider } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import TwitterIcon from "@mui/icons-material/Twitter";

const LINKS_COL1 = [
  { label: "صفحه اصلی", to: "/" },
  { label: "فیلم‌ها", to: "/movies" },
  { label: "سریال‌ها", to: "/tv" },
  { label: "بازیگران", to: "/actors" },
];

const LINKS_COL2 = [
  { label: "۲۵۰ فیلم برتر", to: "/top?tab=movie" },
  { label: "۲۵۰ سریال برتر", to: "/top?tab=tv" },
  { label: "کالکشن‌ها", to: "/collections" },
  { label: "لیست ذخیره‌شده", to: "/favorites" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        bgcolor: "#070707",
        borderTop: "1px solid #1f2229",
        pt: 5,
        pb: 3,
        px: { xs: 2, md: 4 },
      }}
    >
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 2,
                bgcolor: "primary.main",
                display: "grid",
                placeItems: "center",
                color: "#fff",
                fontWeight: 900,
              }}
            >
              گ
            </Box>
            <Typography sx={{ fontWeight: 900, fontSize: 19 }}>گیشه</Typography>
          </Box>
          <Typography
            sx={{ color: "text.secondary", fontSize: 13, lineHeight: 1.9 }}
          >
            گیشه مرجعی کامل برای جستجو و کشف فیلم و سریال با اطلاعات دقیق،
            امتیازها و کالکشن‌هاست. داده‌ها از پایگاه TMDB تأمین می‌شود.
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
            {[InstagramIcon, TelegramIcon, TwitterIcon].map((Icon, i) => (
              <IconButton
                key={i}
                size="small"
                sx={{
                  color: "text.secondary",
                  border: "1px solid #2D303D",
                  "&:hover": { color: "primary.main", borderColor: "primary.main" },
                }}
              >
                <Icon fontSize="small" />
              </IconButton>
            ))}
          </Box>
        </Grid>

        <Grid item xs={6} md={3}>
          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>دسترسی سریع</Typography>
          {LINKS_COL1.map((l) => (
            <Typography
              key={l.to}
              component={RouterLink}
              to={l.to}
              sx={{
                display: "block",
                color: "text.secondary",
                fontSize: 13,
                py: 0.5,
                "&:hover": { color: "primary.main" },
              }}
            >
              {l.label}
            </Typography>
          ))}
        </Grid>

        <Grid item xs={6} md={3}>
          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>برترین‌ها</Typography>
          {LINKS_COL2.map((l) => (
            <Typography
              key={l.to}
              component={RouterLink}
              to={l.to}
              sx={{
                display: "block",
                color: "text.secondary",
                fontSize: 13,
                py: 0.5,
                "&:hover": { color: "primary.main" },
              }}
            >
              {l.label}
            </Typography>
          ))}
        </Grid>

        <Grid item xs={12} md={2}>
          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>درباره</Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
            این محصول با React و Material UI توسعه یافته و به API رسمی TMDB
            متصل است.
          </Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderColor: "#1f2229", my: 3 }} />

      <Typography sx={{ textAlign: "center", color: "text.secondary", fontSize: 12.5 }}>
        © {new Date().getFullYear()} گیشه — تمامی حقوق محفوظ است. | داده‌ها
        توسط TMDB تأمین می‌شود.
      </Typography>
    </Box>
  );
}
