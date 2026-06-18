import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import HeroSlider from "../components/HeroSlider";
import SectionHeader, { SectionHeaderPlain } from "../components/SectionHeader";
import MediaRow from "../components/MediaRow";
import RowSkeleton from "../components/RowSkeleton";

import {
  getTrending,
  getNowPlaying,
  getOnTheAirTV,
  getTopRatedMovies,
  getTopRatedTV,
  getPopularPeople,
  getMovieGenres,
  getTVGenres,
  getCollectionDetail,
  FAMOUS_COLLECTIONS,
  normalizeMedia,
} from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

export default function Home() {
  const { list } = useFavorites();

  const [trending, setTrending] = useState([]);
  const [trendingLoading, setTrendingLoading] = useState(true);

  const [newMovies, setNewMovies] = useState([]);
  const [updatedTV, setUpdatedTV] = useState([]);
  const [topMovies, setTopMovies] = useState([]);
  const [topTV, setTopTV] = useState([]);
  const [people, setPeople] = useState([]);
  const [movieGenres, setMovieGenres] = useState([]);
  const [tvGenres, setTVGenres] = useState([]);
  const [collections, setCollections] = useState([]);

  // Hero: trending
  useEffect(() => {
    getTrending("week", 1)
      .then((d) => setTrending((d.results || []).slice(0, 7)))
      .finally(() => setTrendingLoading(false));
  }, []);

  // Content rows (parallel)
  useEffect(() => {
    Promise.allSettled([
      getNowPlaying(1),
      getOnTheAirTV(1),
      getTopRatedMovies(1),
      getTopRatedTV(1),
      getPopularPeople(1),
      getMovieGenres(),
      getTVGenres(),
    ]).then(([movies, tv, topM, topT, ppl, mGenres, tGenres]) => {
      if (movies.status === "fulfilled")
        setNewMovies(movies.value.results.slice(0, 18).map(normalizeMedia));
      if (tv.status === "fulfilled")
        setUpdatedTV(tv.value.results.slice(0, 18).map(normalizeMedia));
      if (topM.status === "fulfilled")
        setTopMovies(topM.value.results.slice(0, 18).map(normalizeMedia));
      if (topT.status === "fulfilled")
        setTopTV(topT.value.results.slice(0, 18).map(normalizeMedia));
      if (ppl.status === "fulfilled")
        setPeople(
          ppl.value.results.slice(0, 15).map((p) => ({
            id: p.id,
            name: p.name,
            profile: p.profile_path,
            knownFor: (p.known_for || [])
              .slice(0, 2)
              .map((k) => k.title || k.name)
              .join("، "),
          }))
        );
      if (mGenres.status === "fulfilled")
        setMovieGenres(
          (mGenres.value.genres || []).slice(0, 12).map((g) => ({
            ...g,
            type: "movie",
          }))
        );
      if (tGenres.status === "fulfilled")
        setTVGenres(
          (tGenres.value.genres || []).slice(0, 12).map((g) => ({
            ...g,
            type: "tv",
          }))
        );
    });
  }, []);

  // Famous collections
  useEffect(() => {
    Promise.allSettled(
      FAMOUS_COLLECTIONS.slice(0, 10).map((c) => getCollectionDetail(c.id))
    ).then((results) => {
      const list = results
        .filter((r) => r.status === "fulfilled")
        .map((r) => ({
          id: r.value.id,
          name: r.value.name,
          poster: r.value.poster_path,
          backdrop: r.value.backdrop_path,
          partsCount: r.value.parts?.length,
        }));
      setCollections(list);
    });
  }, []);

  // Saved items (movie + tv combined for homepage row)
  const savedItems = [
    ...list("movie").map((i) => ({ ...i, type: "movie" })),
    ...list("tv").map((i) => ({ ...i, type: "tv" })),
  ];

  return (
    <Box>
      {/* Hero */}
      <HeroSlider items={trending} loading={trendingLoading} />

      {/* Updated TV */}
      <SectionHeader title="سریال‌های بروز شده" moreTo="/tv/updated" />
      {updatedTV.length ? (
        <MediaRow items={updatedTV} variant="media" />
      ) : (
        <RowSkeleton />
      )}

      {/* New movies */}
      <SectionHeader title="فیلم‌های جدید" moreTo="/movies/new" />
      {newMovies.length ? (
        <MediaRow items={newMovies} variant="media" />
      ) : (
        <RowSkeleton />
      )}

      {/* TV genres (no "view all") */}
      <SectionHeaderPlain title="ژانر سریال‌ها" />
      {tvGenres.length ? (
        <MediaRow items={tvGenres} variant="genre" />
      ) : (
        <RowSkeleton variant="genre" count={6} />
      )}

      {/* Top 250 series */}
      <SectionHeader title="۲۵۰ سریال برتر IMDB" moreTo="/top?tab=tv" />
      {topTV.length ? (
        <MediaRow items={topTV} variant="media" />
      ) : (
        <RowSkeleton />
      )}

      {/* Top 250 movies */}
      <SectionHeader title="۲۵۰ فیلم برتر IMDB" moreTo="/top?tab=movie" />
      {topMovies.length ? (
        <MediaRow items={topMovies} variant="media" />
      ) : (
        <RowSkeleton />
      )}

      {/* Collections */}
      <SectionHeader title="فیلم‌های کالکشن‌دار" moreTo="/collections" />
      {collections.length ? (
        <MediaRow items={collections} variant="collection" />
      ) : (
        <RowSkeleton variant="collection" count={4} />
      )}

      {/* Actors */}
      <SectionHeader title="بازیگرها" moreTo="/actors" />
      {people.length ? (
        <MediaRow items={people} variant="person" />
      ) : (
        <RowSkeleton variant="person" count={6} />
      )}

      {/* Movie genres (no "view all") */}
      <SectionHeaderPlain title="ژانر فیلم‌ها" />
      {movieGenres.length ? (
        <MediaRow items={movieGenres} variant="genre" />
      ) : (
        <RowSkeleton variant="genre" count={6} />
      )}

      {/* Saved lists */}
      {savedItems.length > 0 && (
        <>
          <SectionHeader title="لیست‌های ذخیره‌شده" moreTo="/favorites" />
          <MediaRow items={savedItems} variant="media" />
        </>
      )}

      <Box sx={{ height: 20 }} />
    </Box>
  );
}
