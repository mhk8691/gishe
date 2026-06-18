import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  InputBase,
  Paper,
  List,
  ListItemButton,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Typography,
  CircularProgress,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MovieIcon from "@mui/icons-material/Movie";
import TvIcon from "@mui/icons-material/Tv";
import PersonIcon from "@mui/icons-material/Person";

import { searchMulti, img, toPersianDigits } from "../api/tmdb";

// Live search dropdown. Debounced multi-search against TMDB.
// Shows results inline; Enter or "see all" navigates to /search?q=
export default function LiveSearch() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const debounceRef = useRef(null);

  // Debounced fetch
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const query = q.trim();
    if (query.length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchMulti(query, 1);
        const filtered = (data.results || [])
          .filter((r) =>
            ["movie", "tv", "person"].includes(r.media_type)
          )
          .slice(0, 8);
        setResults(filtered);
        setOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => debounceRef.current && clearTimeout(debounceRef.current);
  }, [q]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const goItem = (item) => {
    setOpen(false);
    setQ("");
    navigate(`/${item.media_type}/${item.id}`);
  };

  const iconFor = (t) =>
    t === "movie" ? (
      <MovieIcon fontSize="small" />
    ) : t === "tv" ? (
      <TvIcon fontSize="small" />
    ) : (
      <PersonIcon fontSize="small" />
    );

  return (
    <Box ref={boxRef} sx={{ position: "relative", flex: 1, maxWidth: 480 }}>
      <Paper
        component="form"
        onSubmit={submit}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          height: 42,
          bgcolor: "rgba(255,255,255,.06)",
          border: "1px solid #2D303D",
          borderRadius: 3,
          "&:focus-within": {
            borderColor: "primary.main",
            bgcolor: "rgba(255,255,255,.1)",
          },
        }}
      >
        {loading ? (
          <CircularProgress size={18} sx={{ color: "primary.main" }} />
        ) : (
          <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
        )}
        <InputBase
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => results.length && setOpen(true)}
          placeholder="جستجوی فیلم، سریال یا بازیگر..."
          sx={{
            flex: 1,
            color: "text.primary",
            fontSize: 14,
            "& input::placeholder": { color: "text.secondary", opacity: 1 },
          }}
        />
      </Paper>

      {open && (results.length > 0 || (!loading && q.trim().length >= 2)) && (
        <Paper
          sx={{
            position: "absolute",
            top: "calc(100% + 6px)",
            right: 0,
            left: 0,
            bgcolor: "#141821",
            border: "1px solid #2D303D",
            borderRadius: 3,
            zIndex: 1300,
            overflow: "hidden",
            boxShadow: "0 16px 40px rgba(0,0,0,.6)",
          }}
        >
          <List dense disablePadding>
            {results.map((r, idx) => {
              const name =
                r.media_type === "movie"
                  ? r.title
                  : r.media_type === "tv"
                  ? r.name
                  : r.name;
              const sub =
                r.media_type === "person"
                  ? r.known_for_department ||
                    (r.known_for || [])
                      .slice(0, 2)
                      .map((k) => k.title || k.name)
                      .join("، ")
                  : (r.release_date || r.first_air_date || "").slice(0, 4);
              return (
                <div key={`${r.id}-${idx}`}>
                  <ListItemButton onClick={() => goItem(r)} sx={{ py: 1 }}>
                    <ListItemAvatar sx={{ minWidth: 44 }}>
                      {r.media_type === "person" ? (
                        <Avatar
                          variant="rounded"
                          src={img(r.profile_path, "w92")}
                          sx={{ width: 34, height: 44 }}
                        >
                          <PersonIcon />
                        </Avatar>
                      ) : (
                        <Avatar
                          variant="rounded"
                          src={img(r.poster_path, "w92")}
                          sx={{ width: 34, height: 44 }}
                        >
                          {iconFor(r.media_type)}
                        </Avatar>
                      )}
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>
                          {name}
                        </Typography>
                      }
                      secondary={
                        <Typography
                          sx={{
                            fontSize: 11,
                            color: "text.secondary",
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          {iconFor(r.media_type)}
                          {r.vote_average
                            ? `★ ${toPersianDigits(
                                r.vote_average.toFixed(1)
                              )} • `
                            : ""}
                          {sub || ""}
                        </Typography>
                      }
                    />
                  </ListItemButton>
                  {idx < results.length - 1 && (
                    <Divider sx={{ borderColor: "#1f2229" }} />
                  )}
                </div>
              );
            })}
            <Divider sx={{ borderColor: "#1f2229" }} />
            <ListItemButton onClick={submit} sx={{ justifyContent: "center" }}>
              <Typography sx={{ fontSize: 13, color: "primary.main", fontWeight: 700 }}>
                مشاهده همه نتایج برای «{q.trim()}»
              </Typography>
            </ListItemButton>
          </List>
        </Paper>
      )}
    </Box>
  );
}
