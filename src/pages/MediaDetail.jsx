import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Chip,
  Grid,
  Stack,
  Snackbar,
  IconButton,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PlayCircleFilledWhiteIcon from "@mui/icons-material/PlayCircleFilledWhite";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LanguageIcon from "@mui/icons-material/Language";
import PaidIcon from "@mui/icons-material/Paid";
import HowToVoteIcon from "@mui/icons-material/HowToVote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import MovieCreationIcon from "@mui/icons-material/MovieCreation";
import TheatersIcon from "@mui/icons-material/Theaters";
import CloseIcon from "@mui/icons-material/Close";

import DetailRow from "../components/DetailRow";
import PageContainer from "../components/PageContainer";
import { Loader, ErrorState } from "../components/States";

import { img, backdrop, toPersianDigits, normalizeMedia } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

// ─── Design tokens ───────────────────────────────────────────────
const T = {
  bg: "#07080C",
  card: "#0F1116",
  cardBorder: "#1C1E25",
  gold: "#C9A84C",
  goldLight: "#E8D5A3",
  cream: "#E8D5B7",
  muted: "rgba(232,213,183,0.45)",
  faint: "rgba(232,213,183,0.12)",
};

export default function MediaDetail({ id, type, fetcher }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setShowTrailer(false);
    fetcher(id)
      .then((d) => active && setData(d))
      .catch((e) => active && setError(e))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id, fetcher]);

  if (loading) return <Loader label="در حال بارگذاری جزئیات..." />;
  if (error || !data)
    return <ErrorState message="اطلاعات این عنوان در دسترس نیست." />;

const title =
  type === "movie"
    ? data.original_title || data.title
    : data.original_name || data.name;
  const date = type === "movie" ? data.release_date : data.first_air_date;
  const year = date ? new Date(date).getFullYear() : "";
  const saved = isFavorite(type, data.id);

  const cast = (data.credits?.cast || []).slice(0, 12).map((c) => ({
    id: c.id,
    name: c.name,
    profile: c.profile_path,
    character: c.character,
  }));

  const similar = (data.similar?.results || data.recommendations?.results || [])
    .filter((r) => r.poster_path)
    .slice(0, 18)
    .map((r) => normalizeMedia({ ...r, media_type: type, title: r.title || r.name }));

  const director =
    type === "movie"
      ? data.credits?.crew?.find((c) => c.job === "Director")?.name
      : data.created_by?.map((c) => c.name).join("، ");

  const trailer =
    (data.videos?.results || []).find(
      (v) => v.site === "YouTube" && ["Trailer", "Teaser"].includes(v.type) && v.official
    ) || (data.videos?.results || []).find((v) => v.site === "YouTube");

  const seasons = (data.seasons || []).filter(
    (s) => s.season_number > 0 && s.poster_path
  );

  const runtimeLabel =
    type === "movie"
      ? data.runtime ? `${toPersianDigits(data.runtime)} دقیقه` : ""
      : data.number_of_seasons
      ? `${toPersianDigits(data.number_of_seasons)} فصل — ${toPersianDigits(data.number_of_episodes || 0)} قسمت`
      : "";

  const budgetLabel =
    data.budget > 0 ? `$${toPersianDigits(data.budget.toLocaleString("en-US"))}` : "";

  const handleSave = () => {
    toggleFavorite({ id: data.id, type, title, poster: data.poster_path, rating: data.vote_average, date });
    setToast(saved ? "از لیست حذف شد" : "به لیست اضافه شد");
  };

  const TypeIcon = type === "movie" ? MovieCreationIcon : TheatersIcon;

  const metaItems = [
    year && { label: type === "movie" ? "سال انتشار" : "سال شروع", value: toPersianDigits(year), icon: <CalendarMonthIcon sx={{ fontSize: 16 }} /> },
    runtimeLabel && { label: "مدت زمان", value: runtimeLabel, icon: <AccessTimeIcon sx={{ fontSize: 16 }} /> },
    data.original_language && { label: "زبان اصلی", value: langName(data.original_language), icon: <LanguageIcon sx={{ fontSize: 16 }} /> },
    data.status && { label: "وضعیت", value: data.status, icon: <CheckCircleIcon sx={{ fontSize: 16 }} /> },
    budgetLabel && { label: "بودجه", value: budgetLabel, icon: <PaidIcon sx={{ fontSize: 16 }} /> },
    data.vote_count > 0 && {
      label: "تعداد آراء",
      value: toPersianDigits(data.vote_count.toLocaleString("en-US")),
      icon: <HowToVoteIcon sx={{ fontSize: 16 }} />,
    },
  ].filter(Boolean);

  return (
    <Box sx={{ bgcolor: T.bg, minHeight: "100vh", color: T.cream, direction: "rtl" }}>

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <Box sx={{ position: "relative", width: "100%", minHeight: { xs: 340, md: 500 }, overflow: "hidden" }}>
        <Box
          component="img"
          src={backdrop(data.backdrop_path, "original")}
          alt=""
          sx={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center 20%",
            filter: "brightness(0.28) saturate(0.6)",
          }}
        />
        <Box sx={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, transparent 30%, ${T.bg} 100%),
                       linear-gradient(to bottom, transparent 40%, ${T.bg} 100%)`,
        }} />
        <Box sx={{ position: "relative", display: "flex", justifyContent: "center", pt: { xs: 5, md: 7 } }}>
          <Box sx={{ position: "relative", display: "inline-block" }}>
            <Box
              component="img"
              src={img(data.poster_path, "w500")}
              alt={title}
              sx={{
                width: { xs: 155, md: 210 },
                aspectRatio: "2/3",
                objectFit: "cover",
                borderRadius: "12px",
                display: "block",
                boxShadow: `0 32px 80px rgba(0,0,0,0.85), 0 0 0 1px ${T.cardBorder}`,
              }}
            />
            {/* badge — right چون MUI آن را mirror می‌کند */}
            {data.vote_average > 0 && (
              <Box sx={{
                position: "absolute",
                bottom: -14,
                right: -14,
                width: 56,
                height: 56,
                borderRadius: "50%",
                bgcolor: T.bg,
                border: `2px solid ${T.gold}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 4px 20px rgba(201,168,76,0.35)`,
              }}>
                <StarIcon sx={{ fontSize: 12, color: T.gold, mb: .5 }} />
                <Typography sx={{ fontSize: 13, fontWeight: 900, color: T.gold, lineHeight: 1 }}>
                  {toPersianDigits(data.vote_average.toFixed(1))}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* ══════════════════════════════════════════
          TITLE BLOCK
      ══════════════════════════════════════════ */}
      <Box sx={{ textAlign: "center", pt: 4, pb: 1, px: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 1.5 }}>
          <Box sx={{
            display: "inline-flex", alignItems: "center", gap: 0.6,
            px: 1.5, py: 0.4,
            border: `1px solid ${T.cardBorder}`,
            borderRadius: "999px",
            color: T.muted,
            fontSize: 12,
            letterSpacing: "0.08em",
          }}>
            <TypeIcon sx={{ fontSize: 13 }} />
            {type === "movie" ? "فیلم" : "سریال"}
            {year && <> · {toPersianDigits(year)}</>}
          </Box>
        </Box>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 26, md: 42 },
            fontWeight: 900,
            color: T.cream,
            lineHeight: 1.2,
            mb: 0.5,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </Typography>

       {((type === "movie" &&
  data.original_title &&
  data.original_title !== title) ||
  (type === "tv" &&
  data.original_name &&
  data.original_name !== title)) && (
  <Typography
    sx={{
      color: T.muted,
      fontSize: 14,
      mb: 1.5,
      fontStyle: "italic",
    }}
  >
    {type === "movie" ? data.original_title : data.original_name}
  </Typography>
)}

        <Box sx={{
          mx: "auto", my: 2,
          width: 80, height: 2,
          background: `linear-gradient(to right, transparent, ${T.gold}, transparent)`,
          borderRadius: 2,
        }} />

        <Stack sx={{flexDirection:'column',alignItems:'flex-end'}}>
           {data.genres?.length > 0 && (
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap  sx={{ mb: 2.5 }}>
            {data.genres.map((g) => (
              <Chip
                key={g.id}
                label={g.name}
                size="small"
                component={RouterLink}
                to={`/genre/${type}/${g.id}`}
                clickable
                sx={{
                  bgcolor: T.faint,
                  color: T.cream,
                  fontSize: 12,
                  fontWeight: 600,
                  border: `1px solid ${T.cardBorder}`,
                  "&:hover": { bgcolor: T.gold, color: T.bg, borderColor: T.gold },
                  transition: "all .2s",
                }}
              />
            ))}
          </Stack>
        )}
         <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" useFlexGap>
          {trailer && (
            <Button
              variant="contained"
              startIcon={<PlayCircleFilledWhiteIcon />}
              onClick={() => setShowTrailer(true)}
              sx={{
                bgcolor: T.gold,
                color: T.bg,
                fontWeight: 800,
                fontSize: 14,
                px: 3,
                py: 1.1,
                borderRadius: "10px",
                boxShadow: `0 4px 20px rgba(201,168,76,0.4)`,
                "&:hover": { bgcolor: T.goldLight },
              }}
            >
              تریلر
            </Button>
          )}
          {/* endIcon چون RTL آن را سمت چپ متن می‌برد */}
          <Button
            variant="outlined"
            endIcon={saved ? <FavoriteIcon sx={{ color: "#E85B7A" ,mr:1}} /> : <FavoriteBorderIcon sx={{mr:1}} />}
            onClick={handleSave}
            sx={{
              borderColor: saved ? "#E85B7A" : T.cardBorder,
              color: saved ? "#E85B7A" : T.muted,
              fontWeight: 700,
              fontSize: 14,
              px: 3,
              py: 1.1,
              borderRadius: "10px",
              bgcolor: T.faint,
              "&:hover": { borderColor: "#E85B7A", color: "#E85B7A", bgcolor: "rgba(232,91,122,0.08)" },
              transition: "all .2s",
            }}
          >
            {saved ? "در لیست شما" : "افزودن به لیست"}
          </Button>
        </Stack>
        </Stack>

       
      </Box>

      {/* ══════════════════════════════════════════
          BODY
      ══════════════════════════════════════════ */}
      <PageContainer sx={{ mt: 5 }}>
        <Grid container spacing={5} sx={{ direction: "rtl" }}>

          {/* ── Main column ── */}
          <Grid item xs={12} md={8}>

            {data.tagline && (
              <Typography sx={{
                fontSize: 15,
                fontStyle: "italic",
                color: T.gold,
                mb: 3,
                opacity: 0.85,
                textAlign: "center",
                letterSpacing: "0.03em",
              }}>
                «{data.tagline}»
              </Typography>
            )}

            <SectionHeading>خلاصه داستان</SectionHeading>
            <Typography sx={{ color: T.muted, fontSize: 15, lineHeight: 2.2, mb: 4 ,textAlign:'left'}}>
              {data.overview || "خلاصه‌ای برای این عنوان موجود نیست."}
            </Typography>

            {/* director — flex-end چون RTL آن را به راست می‌برد */}
            {director && (
              <Box sx={{ mb: 4, display: "flex", alignItems: "center", gap: 1.5, justifyContent: "flex-end" }}>
                <Box>
                  <Typography sx={{ fontSize: 11, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em" ,textAlign:'left'}}>
                    {type === "movie" ? "کارگردان" : "سازنده"}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: 16, color: T.cream }}>
                    {director}
                  </Typography>
                </Box>
                <Box sx={{ width: 2, height: 36, bgcolor: T.gold, borderRadius: 2, flexShrink: 0 }} />
              </Box>
            )}

            {trailer && (
              <Box sx={{ mb: 5 }}>
                <SectionHeading>تریلر</SectionHeading>
                <Box
                  onClick={() => setShowTrailer(true)}
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16/9",
                    borderRadius: "14px",
                    overflow: "hidden",
                    cursor: "pointer",
                    border: `1px solid ${T.cardBorder}`,
                    "&:hover .thumb": { transform: "scale(1.03)" },
                    "&:hover .play-ring": { borderColor: T.gold },
                  }}
                >
                  <Box
                    className="thumb"
                    component="img"
                    src={backdrop(data.backdrop_path, "w780")}
                    alt="تریلر"
                    sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s ease" }}
                  />
                  <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(7,8,12,0.55)" }} />
                  <Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                    <Box
                      className="play-ring"
                      sx={{
                        width: 68, height: 68,
                        borderRadius: "50%",
                        border: `2px solid rgba(232,213,183,0.5)`,
                        display: "grid",
                        placeItems: "center",
                        transition: "border-color .3s",
                        backdropFilter: "blur(4px)",
                        bgcolor: "rgba(7,8,12,0.4)",
                      }}
                    >
                      <PlayCircleFilledWhiteIcon sx={{ fontSize: 34, color: T.cream }} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            )}

            {cast.length > 0 && (
              <Box sx={{ mb: 5 }}>
                <SectionHeading>بازیگران</SectionHeading>
                  <Grid container spacing={2} direction={'row-reverse'}>

                  {cast.map((c) => (
                    <Grid size={2}>
                      <CastCard key={c.id} person={c} />
                    </Grid>
                  ))}
                  </Grid>
              </Box>
            )}

            {type === "tv" && seasons.length > 0 && (
              <Box sx={{ mb: 5 }}>
                <SectionHeading>فصل‌ها</SectionHeading>
                  <Grid container spacing={2} direction={'row-reverse'}>

                  {seasons.map((s) => <Grid size={1.5}>
                    <SeasonCard key={s.id} season={s} />
                  </Grid>)}
                  </Grid>
              </Box>
            )}
          </Grid>

          {/* ── Sidebar ── */}
          <Grid item xs={12} md={4} sx={{width:'100%'}}>
            <Box sx={{ position: "sticky", top: 80 }}>
              <SectionHeading>اطلاعات</SectionHeading>
              <Box sx={{
                bgcolor: T.card,
                border: `1px solid ${T.cardBorder}`,
                borderRadius: "14px",
                overflow: "hidden",
              }}>
                {metaItems.map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      px: 2.5,
                      py: 1.8,
                      borderBottom: i < metaItems.length - 1 ? `1px solid ${T.cardBorder}` : "none",
                      justifyContent:'space-between',
                      flexDirection:'row-reverse'
                    }}
                  >
                  <Stack sx={{flexDirection:'row-reverse',alignItems:'center',gap:1}}>
                      <Box sx={{ color: T.gold, flexShrink: 0, display: "flex" }}>{item.icon}</Box>
                      <Typography sx={{ fontSize: 13, color: T.muted, letterSpacing: "0.06em", mb: 0.2 }}>
                        {item.label}
                      </Typography>
                  </Stack>
                    
                      <Typography sx={{ fontSize: 12, fontWeight: 700, color: T.cream,textAlign:'left',direction:'ltr' }}>
                        {item.value}
                      </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>

        {similar.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <DetailRow title="آثار مشابه" items={similar} />
          </Box>
        )}
      </PageContainer>

      {/* ══════════════════════════════════════════
          TRAILER MODAL
      ══════════════════════════════════════════ */}
      {showTrailer && trailer && (
        <Box
          onClick={() => setShowTrailer(false)}
          sx={{
            position: "fixed", inset: 0,
            bgcolor: "rgba(7,8,12,0.95)",
            zIndex: 2000,
            display: "grid",
            placeItems: "center",
            p: { xs: 1.5, md: 4 },
          }}
        >
          {/* right چون MUI در RTL آن را به چپ mirror می‌کند */}
          <IconButton
            onClick={() => setShowTrailer(false)}
            sx={{
              position: "absolute", top: 20, right: 20,
              color: T.cream,
              bgcolor: T.faint,
              border: `1px solid ${T.cardBorder}`,
              "&:hover": { bgcolor: T.cardBorder },
            }}
          >
            <CloseIcon />
          </IconButton>
          <Box
            component="iframe"
            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
            title="تریلر"
            allow="autoplay; encrypted-media"
            allowFullScreen
            onClick={(e) => e.stopPropagation()}
            sx={{
              width: "100%", maxWidth: 960,
              aspectRatio: "16/9",
              border: "none",
              borderRadius: "12px",
              boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
            }}
          />
        </Box>
      )}

      <Snackbar
        open={!!toast}
        autoHideDuration={1600}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{
          sx: {
            bgcolor: T.card,
            color: T.cream,
            fontSize: 13,
            borderRadius: "10px",
            border: `1px solid ${T.cardBorder}`,
          },
        }}
      />
    </Box>
  );
}

// ─── Section heading ──────────────────────────────────────────────
// گرادیان to left چون MUI گرادیان CSS را mirror نمی‌کند
function SectionHeading({ children }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 ,justifyContent:'flex-end'}}>
      <Box sx={{
        width: 22, height: 2,
        background: `linear-gradient(to left, ${T.gold}, transparent)`,
        borderRadius: 2,
        flexShrink: 0,
      }} />
      <Typography sx={{
        fontSize: 13,
        fontWeight: 800,
        color: T.muted,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
      }}>
        {children}
      </Typography>
    </Box>
  );
}

// ─── CastCard ─────────────────────────────────────────────────────
function CastCard({ person }) {
  return (
    <RouterLink to={`/person/${person.id}`} style={{ textDecoration: "none" }}>
      <Box sx={{
        borderRadius: "10px",
        overflow: "hidden",
        bgcolor: T.card,
        border: `1px solid ${T.cardBorder}`,
        transition: "border-color .2s, transform .2s",
        "&:hover": { borderColor: T.gold, transform: "translateY(-4px)" },
      }}>
        <Box sx={{ aspectRatio: "2/3", overflow: "hidden", bgcolor: "#0a0b0f" }}>
          {person.profile ? (
            <Box
              component="img"
              src={img(person.profile, "w185")}
              alt={person.name}
              loading="lazy"
              sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <Box sx={{ width: "100%", height: "100%", display: "grid", placeItems: "center", color: T.cardBorder, fontSize: 28 }}>
              👤
            </Box>
          )}
        </Box>
        <Box sx={{ p: 1 }}>
          <Typography sx={{ fontSize: 11.5, fontWeight: 700, color: T.cream, lineHeight: 1.4, mb: 0.3,textAlign:'center' }}
            className="line-clamp-2">
            {person.name}
          </Typography>
          {person.character && (
            <Typography sx={{ fontSize: 10, color: T.muted,textAlign:'center' }} className="line-clamp-1">
              {person.character}
            </Typography>
          )}
        </Box>
      </Box>
    </RouterLink>
  );
}

// ─── SeasonCard ───────────────────────────────────────────────────
function SeasonCard({ season }) {
  return (
    <Box sx={{
      borderRadius: "10px",
      overflow: "hidden",
      bgcolor: T.card,
      border: `1px solid ${T.cardBorder}`,
    }}>
      <Box sx={{ aspectRatio: "2/3", overflow: "hidden" }}>
        <Box
          component="img"
          src={img(season.poster_path, "w185")}
          alt={season.name}
          loading="lazy"
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </Box>
      <Box sx={{ p: 1 }}>
        <Typography sx={{ fontSize: 11.5, fontWeight: 700, color: T.cream, lineHeight: 1.4,textAlign:'left' }}
          className="line-clamp-2">
          {season.name}
        </Typography>
        {season.episode_count && (
          <Typography sx={{ fontSize: 10, color: T.muted, mt: 0.3,textAlign:'left' }}>
            {toPersianDigits(season.episode_count)} قسمت
          </Typography>
        )}
      </Box>
    </Box>
  );
}

// ─── Language lookup ──────────────────────────────────────────────
function langName(code) {
  const map = {
    en: "انگلیسی", fa: "فارسی", fr: "فرانسوی", de: "آلمانی",
    ja: "ژاپنی", ko: "کره‌ای", zh: "چینی", es: "اسپانیایی",
    it: "ایتالیایی", ru: "روسی", hi: "هندی", ar: "عربی",
    tr: "ترکی", pt: "پرتغالی",
  };
  return map[code] || code?.toUpperCase();
}