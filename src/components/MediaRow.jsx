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

// Horizontal scrollable slider row that renders different card types.
// `variant`: 'media' | 'person' | 'genre' | 'collection'
export default function MediaRow({ items = [], variant = "media" }) {
  if (!items?.length) return null;

  const renderCard = (item, index) => {
    switch (variant) {
      case "person":
        return <PersonCard person={item} />;
      case "genre":
        return <GenreCard genre={item} />;
      case "collection":
        return <CollectionCard collection={item} />;
      case "media":
      default:
        return <MediaCard item={item} />;
    }
  };

  // Per-variant slide widths (a bit wider for collections/genres)
  const slideWidth = {
    media: { xs: 140, sm: 160, md: 175 },
    person: { xs: 130, sm: 150, md: 165 },
    genre: { xs: 180, sm: 220, md: 260 },
    collection: { xs: 240, sm: 300, md: 340 },
  }[variant];

  return (
    <Box sx={{ px: { xs: 1, md: 2 }, pb: 1 }}>
      <Swiper
        modules={[Navigation, FreeMode]}
        navigation
        freeMode
        grabCursor
        spaceBetween={14}
        slidesPerView="auto"
        className="gisheh-row"
      >
        {items.map((item, i) => (
          <SwiperSlide
            key={`${item.id ?? i}-${i}`}
            style={{
              width: `clamp(${slideWidth.xs}px, ${
                variant === "collection" ? 28 : 22
              }vw, ${slideWidth.md}px)`,
            }}
          >
            {renderCard(item, i)}
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
