import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Typography, Tabs, Tab, Grid } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

import MediaCard from "../components/MediaCard";
import CollectionCard from "../components/CollectionCard";
import PageContainer from "../components/PageContainer";
import { EmptyState } from "../components/States";
import { useFavorites } from "../context/FavoritesContext";

const TABS = [
  { key: "movie", label: "فیلم" },
  { key: "tv", label: "سریال" },
  { key: "collection", label: "کالکشن" },
];

// Saved lists page with a tab bar (movies / series / collections).
export default function Favorites() {
  const { list, count } = useFavorites();
  const [params, setParams] = useSearchParams();
  const tab = TABS.some((t) => t.key === params.get("tab"))
    ? params.get("tab")
    : "movie";

  const setTab = (k) => {
    const next = new URLSearchParams(params);
    next.set("tab", k);
    setParams(next);
  };

  const items = list(tab);

  return (
    <PageContainer>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, my: 3 }}>
        <FavoriteIcon sx={{ color: "#ff437e", fontSize: 30 }} />
        <Typography variant="h4" sx={{ fontWeight: 900 }}>
          لیست‌های ذخیره‌شده
        </Typography>
      </Box>

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{
          borderBottom: "1px solid #1f2229",
          mb: 3,
          "& .MuiTab-root": { fontWeight: 700, fontSize: 15 },
        }}
      >
        {TABS.map((t) => (
          <Tab
            key={t.key}
            value={t.key}
            label={`${t.label} (${count(t.key)})`}
          />
        ))}
      </Tabs>

      {items.length === 0 ? (
        <EmptyState
          icon={<FavoriteIcon sx={{ fontSize: "inherit" }} />}
          message={`هنوز ${TABS.find((t) => t.key === tab)?.label}ی به لیست اضافه نکرده‌اید.`}
        />
      ) : tab === "collection" ? (
        <Grid container spacing={2.5}>
          {items.map((c) => (
            <Grid item key={c.id} xs={12} sm={6} md={4} lg={3}>
              <CollectionCard collection={c} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={2}>
          {items.map((m) => (
            <Grid item key={`${m.type}-${m.id}`} xs={6} sm={4} md={3} lg={2}>
              <MediaCard item={m} />
            </Grid>
          ))}
        </Grid>
      )}
    </PageContainer>
  );
}
