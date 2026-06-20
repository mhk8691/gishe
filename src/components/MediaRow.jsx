import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";

import { Box } from "@mui/material";

import MediaCard from "./MediaCard";
import PersonCard from "./PersonCard";
import GenreCard from "./GenreCard";
import CollectionCard from "./CollectionCard";

// variant: 'media' | 'person' | 'genre' | 'collection'
export default function MediaRow({ items = [], variant = "media" }) {
  if (!items?.length) return null;

  // Slide width config per variant
  const WIDTHS = {
    media:      { min: 140, max: 175, vw: 22 },
    person:     { min: 130, max: 165, vw: 20 },
    genre:      { min: 200, max: 280, vw: 26 },
    collection: { min: 240, max: 340, vw: 28 },
  };

  const w = WIDTHS[variant] ?? WIDTHS.media;
  const slideStyle = {
    width: `clamp(${w.min}px, ${w.vw}vw, ${w.max}px)`,
  };

  const renderCard = (item) => {
    switch (variant) {
      case "person":     return <PersonCard person={item} />;
      case "genre":      return <GenreCard genre={item} />;
      case "collection": return <CollectionCard collection={item} />;
      default:           return <MediaCard item={item} />;
    }
  };

  return (
    <Box sx={{ px: { xs: 1, md: 2 }, pb: 1 }}>
      <Swiper
        modules={[Navigation, FreeMode]}
        navigation
        freeMode
        grabCursor
        spaceBetween={12}
        slidesPerView="auto"
      >
        {items.map((item, i) => (
          <SwiperSlide
            key={`${variant}-${item.id ?? i}`}
            style={slideStyle}
          >
            {renderCard(item)}
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
