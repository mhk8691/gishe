import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import {
  Box,
  Typography,
  Button,
  Skeleton,
  Chip,
} from "@mui/material";

import StarIcon from "@mui/icons-material/Star";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

import { backdrop, toPersianDigits } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

/* ---------------- Hero Slide ---------------- */

function HeroSlide({ item }) {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const type = item.media_type === "tv" ? "tv" : "movie";
  const title = type === "movie" ? item.title : item.name;
  const year = (
    type === "movie"
      ? item.release_date
      : item.first_air_date
  )?.slice(0, 4);
  
  const saved = isFavorite(type, item.id);

  const handleSave = () => {
    toggleFavorite({ 
      id: item.id, 
      type, 
      title, 
      poster: item.poster_path, 
      rating: item.vote_average, 
      date: type === "movie" ? item.release_date : item.first_air_date 
    });
  };

  return (
    <Box sx={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      {/* Backdrop */}
      <Box
        component="img"
        src={backdrop(item.backdrop_path, "w1280")}
        alt={title}
        loading="eager"
        onLoad={() => setLoaded(true)}
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: loaded ? 1 : 0,
          transition: "opacity .6s ease",
        }}
      />

      {/* Gradient */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,.4) 0%, rgba(0,0,0,.1) 45%, transparent 100%)",
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          p: { xs: "1.5rem", md: "2.5rem 3rem" },
          direction: "ltr",
          maxWidth: { xs: "100%", md: 580 },
        }}
      >
        {/* Chips */}
        <Box sx={{ display: "flex", gap: 1, mb: 1.5, flexWrap: "wrap" }}>
          <Chip
            label={type === "movie" ? "فیلم" : "سریال"}
            size="small"
            sx={{ bgcolor: "error.main", color: "#fff", fontSize: 12 }}
          />

          {item.vote_average > 0 && (
            <Chip
              icon={<StarIcon sx={{ fontSize: 13, color: "#F5C518" }} />}
              label={toPersianDigits(item.vote_average.toFixed(1))}
              size="small"
              sx={{
                bgcolor: "rgba(0,0,0,.55)",
                color: "#F5C518",
                border: "1px solid rgba(245,197,24,.4)",
              }}
            />
          )}

          {year && (
            <Chip
              label={toPersianDigits(year)}
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,.15)",
                color: "#fff",
                fontSize: 12,
              }}
            />
          )}
        </Box>

        {/* Title */}
        <Typography
          variant="h3"
          sx={{
            fontWeight: 500,
            fontSize: { xs: 26, md: 40 },
            color: "#fff",
            mb: 1,
          }}
        >
          {title}
        </Typography>

        {/* Overview */}
        {item.overview && (
          <Typography
            sx={{
              color: "rgba(255,255,255,.82)",
              fontSize: { xs: 13, md: 14 },
              lineHeight: 1.7,
              mb: 2.5,
              maxWidth: 500,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {item.overview}
          </Typography>
        )}

        {/* Buttons */}
        <Box sx={{ display: "flex", gap: 1.5, mt: 3 }}>
          <Button
            variant="contained"
            onClick={() => navigate(`/${type}/${item.id}`)}
            sx={{
              bgcolor: "#fff",
              color: "#111",
              fontSize: 14,
              borderRadius: 2,
              px: 3,
              py: 1.2,
              "&:hover": { bgcolor: "rgba(255,255,255,.88)" },
            }}
          >
            <PlayCircleFilledIcon sx={{ mr: 1 }} />
            مشاهده جزئیات
          </Button>

          <Button
            variant="outlined"
            onClick={handleSave}
            endIcon={saved ? 
              <FavoriteIcon sx={{ color: "#E85B7A" }} /> : 
              <FavoriteBorderIcon />
            }
            sx={{
              borderColor: saved ? "#E85B7A" : "rgba(255,255,255,.4)",
              color: saved ? "#E85B7A" : "#fff",
              bgcolor: saved ? "rgba(232,91,122,0.12)" : "rgba(255,255,255,.12)",
              borderRadius: 2,
              px: 3,
              py: 1.2,
              "&:hover": {
                borderColor: saved ? "#E85B7A" : "#fff",
                bgcolor: saved ? "rgba(232,91,122,0.2)" : "rgba(255,255,255,.2)",
              },
              transition: "all .2s",
            }}
          >
            {saved ? "در لیست شما" : "افزودن به لیست"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

/* ---------------- Hero Slider ---------------- */

export default function HeroSlider({ items = [], loading = false }) {
  const swiperRef = useRef(null);

  if (loading) {
    return (
      <Skeleton
        variant="rounded"
        sx={{
          width: "100%",
          height: { xs: 400, md: 560, lg: 640 },
        }}
      />
    );
  }

  if (!items.length) return null;

  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: 400, md: 560, lg: 640 },
        bgcolor: "#050505",
        borderRadius: 2,
        overflow: "hidden",

        "& .swiper": { height: "100%" },
        "& .swiper-wrapper": { height: "100%" },
        "& .swiper-slide": { height: "100%" },

        "& .swiper-pagination": { bottom: "1.2rem" },
        "& .swiper-pagination-bullet": {
          bgcolor: "rgba(255,255,255,.4)",
          opacity: 1,
        },
        "& .swiper-pagination-bullet-active": {
          bgcolor: "#fff",
          width: 20,
          borderRadius: 3,
        },
      }}
    >
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={items.length > 1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={() => {
          if (swiperRef.current?.autoplay) {
            swiperRef.current.autoplay.stop();
            swiperRef.current.autoplay.start();
          }
        }}
        style={{ width: "100%", height: "100%" }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <HeroSlide item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}