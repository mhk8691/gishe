import { useState } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MovieIcon from "@mui/icons-material/Movie";
import TheatersIcon from "@mui/icons-material/Theaters";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LayersIcon from "@mui/icons-material/Layers";
import PersonIcon from "@mui/icons-material/Person";

import LiveSearch from "./LiveSearch";
import { useFavorites } from "../context/FavoritesContext";

const NAV_LINKS = [
  { label: "خانه", to: "/" },
  { label: "فیلم‌ها", to: "/movies" },
  { label: "سریال‌ها", to: "/tv" },
  { label: "۲۵۰ برتر", to: "/top" },
  { label: "بازیگران", to: "/actors" },
  { label: "کالکشن‌ها", to: "/collections" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { count } = useFavorites();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const totalSaved =
    count("movie") + count("tv") + count("collection");

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(3,3,3,.92)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #1f2229",
      }}
    >
      <Toolbar sx={{ gap: { xs: 1, md: 2 }, minHeight: { xs: 60, md: 66 } }}>
        {/* Mobile menu */}
        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{ display: { xs: "flex", md: "none" }, color: "text.primary" }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo */}
        <Box
          component={RouterLink}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexShrink: 0,
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: 2,
              bgcolor: "primary.main",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontWeight: 900,
              fontSize: 18,
            }}
          >
            گ
          </Box>
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: { xs: 18, md: 21 },
              letterSpacing: "-0.5px",
            }}
          >
            گیشه
          </Typography>
        </Box>

        {/* Desktop nav links */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 0.5,
            mr: 1,
          }}
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(link.to);
            return (
              <Button
                key={link.to}
                component={RouterLink}
                to={link.to}
                sx={{
                  color: active ? "primary.main" : "text.secondary",
                  fontWeight: 700,
                  fontSize: 14,
                  "&:hover": { color: "primary.main", bgcolor: "transparent" },
                }}
              >
                {link.label}
              </Button>
            );
          })}
        </Box>

        {/* Spacer + search */}
        <Box sx={{ flex: 1 }} />
        <Box sx={{ flex: { xs: 1, md: "0 0 360px" }, display: "flex" }}>
          <LiveSearch />
        </Box>

        {/* Favorites button */}
        <IconButton
          onClick={() => navigate("/favorites")}
          sx={{
            color: location.pathname.startsWith("/favorites")
              ? "primary.main"
              : "text.secondary",
            "&:hover": { color: "primary.main" },
          }}
        >
          <Badge badgeContent={totalSaved || undefined} color="error">
            <FavoriteIcon />
          </Badge>
        </IconButton>
      </Toolbar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, bgcolor: "#0d0d0d", color: "#F9F9F9" } }}
      >
        <Box sx={{ p: 2 }}>
          <Typography sx={{ fontWeight: 900, fontSize: 20, mb: 1 }}>
            گیشه
          </Typography>
          <Divider sx={{ borderColor: "#2D303D", mb: 1 }} />
          <List>
            {NAV_LINKS.map((link) => (
              <ListItem
                key={link.to}
                component={RouterLink}
                to={link.to}
                onClick={() => setDrawerOpen(false)}
                sx={{
                  borderRadius: 2,
                  color: "text.primary",
                  "&:hover": { bgcolor: "#1F2A3A" },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}
                />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ borderColor: "#2D303D", my: 1 }} />
          <List>
            <ListItem
              component={RouterLink}
              to="/favorites"
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: 2 }}
            >
              <FavoriteIcon sx={{ ml: 1.5, fontSize: 20, color: "#ff437e" }} />
              <ListItemText
                primary="لیست‌های ذخیره‌شده"
                primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}
              />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
