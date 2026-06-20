import { useEffect, useState } from "react";
import { Box, Typography, Grid } from "@mui/material";

import CollectionCard from "../components/CollectionCard";
import PageContainer from "../components/PageContainer";
import { Loader } from "../components/States";
import { getCollectionDetail, FAMOUS_COLLECTIONS } from "../api/tmdb";

// Grid of all famous collections.
export default function CollectionsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.allSettled(
      FAMOUS_COLLECTIONS.map((c) => getCollectionDetail(c.id))
    )
      .then((results) => {
        if (!active) return;
        const list = results
          .filter((r) => r.status === "fulfilled")
          .map((r) => ({
            id: r.value.id,
            name: r.value.name,
            poster: r.value.poster_path,
            backdrop: r.value.backdrop_path,
            partsCount: r.value.parts?.length,
          }));
        setItems(list);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <PageContainer>
      <Typography variant="h4" sx={{ fontWeight: 900, my: 3 }}>
        کالکشن فیلم‌ها
      </Typography>
      {loading ? (
        <Loader label="در حال بارگذاری کالکشن‌ها..." />
      ) : (
        <Grid container spacing={2.5}>
          {items.map((c) => (
            <Grid item key={c.id}   sx={{
        width: {
          xs: '50%',   
          sm: '33.33%', 
          md: '30%',   // 5 تا
        },
      }}>
              <CollectionCard collection={c} />
            </Grid>
          ))}
        </Grid>
      )}
    </PageContainer>
  );
}
