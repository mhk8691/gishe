import axios from "axios";

// TMDB API configuration
const API_KEY = "8a9f29790a0a618c4a642321d944b552";
const BASE_URL = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";

// Image size helpers — returns full URL for a path
export const img = (path, size = "w500") =>
  path ? `${IMG_BASE}/${size}${path}` : "";

export const backdrop = (path, size = "original") =>
  path ? `${IMG_BASE}/${size}${path}` : "";

// Predefined famous collections (TMDB collection IDs) used on the homepage
export const FAMOUS_COLLECTIONS = [
  { id: 1241, name: "هری پاتر" },
  { id: 119, name: "ارباب حلقه‌ها" },
  { id: 86311, name: "انتقام‌جویان" },
  { id: 528, name: "مسابقه سرعت و خشم" },
  { id: 645, name: "جیمز باند" },
  { id: 1570, name: "استار وارز" },
  { id: 10, name: "مردان اکس" },
  { id: 9485, name: "نمایش ترسناک" },
  { id: 558, name: "اسب‌های تیز" },
  { id: 8945, name: "جان ویک" },
];

// Configured axios instance
const client = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "fa-IR",
  },
});

// Generic request helper — returns parsed data
async function get(path, params = {}) {
  try {
    const { data } = await client.get(path, { params });
    return data;
  } catch (err) {
    console.error("TMDB request failed:", path, err?.response?.status);
    throw err;
  }
}

// ---- Trending ----
export const getTrending = (window = "week", page = 1) =>
  get(`/trending/all/${window}`, { page });

// ---- Movies ----
export const getNowPlaying = (page = 1) => get("/movie/now_playing", { page });
export const getPopularMovies = (page = 1) => get("/movie/popular", { page });
export const getTopRatedMovies = (page = 1) => get("/movie/top_rated", { page });
export const getUpcomingMovies = (page = 1) => get("/movie/upcoming", { page });

// ---- TV ----
export const getOnTheAirTV = (page = 1) => get("/tv/on_the_air", { page });
export const getPopularTV = (page = 1) => get("/tv/popular", { page });
export const getTopRatedTV = (page = 1) => get("/tv/top_rated", { page });
export const getAiringTodayTV = (page = 1) => get("/tv/airing_today", { page });

// ---- People ----
export const getPopularPeople = (page = 1) => get("/person/popular", { page });

// ---- Genres ----
export const getMovieGenres = () => get("/genre/movie/list",{
  language:'en'
});
export const getTVGenres = () => get("/genre/tv/list",{
   language: "en",
});

// ---- Discover by genre ----
export const discoverMovies = (genreId, page = 1) =>
  get("/discover/movie", {
    with_genres: genreId,
    page,
    sort_by: "popularity.desc",
    "vote_count.gte": 50,
  });

export const discoverTV = (genreId, page = 1) =>
  get("/discover/tv", {
    with_genres: genreId,
    page,
    sort_by: "popularity.desc",
    "vote_count.gte": 20,
  });

// Fetch the most popular backdrop for a given genre.
// Used to give the (image-less) genre cards a real representative image,
// e.g. the TV "Drama" genre uses the Breaking Bad backdrop.
export async function getGenreBackdrop(type, genreId) {
  try {
    const data =
      type === "tv" ? await discoverTV(genreId, 1) : await discoverMovies(genreId, 1);
    const top = (data.results || []).find((r) => r.backdrop_path);
    return top ? top.backdrop_path : null;
  } catch {
    return null;
  }
}

// ---- Search ----
export const searchMulti = (query, page = 1) =>
  get("/search/multi", { query, page, include_adult: false });

// ---- Details ----
export const getMovieDetail = (id) =>
  get(`/movie/${id}`, {
    append_to_response: "credits,similar,recommendations,videos,images",
  });

export const getTVDetail = (id) =>
  get(`/tv/${id}`, {
    append_to_response: "credits,similar,recommendations,videos,images",
  });

export const getPersonDetail = (id) =>
  get(`/person/${id}`, {
    append_to_response: "movie_credits,tv_credits,images",
  });

export const getCollectionDetail = (id) => get(`/collection/${id}`);

// ---- Utility ----
// Returns a normalized title/year/rating regardless of movie/tv type
export const normalizeMedia = (item) => {
  if (!item) return null;
  const isMovie = item.media_type === "movie" || !!item.title;
  return {
    id: item.id,
    type: isMovie ? "movie" : "tv",
    title: isMovie ? item.title : item.name,
    originalTitle: isMovie ? item.original_title : item.original_name,
    poster: item.poster_path,
    backdrop: item.backdrop_path,
    overview: item.overview,
    rating: item.vote_average ?? 0,
    votes: item.vote_count ?? 0,
    date: isMovie ? item.release_date : item.first_air_date,
    genreIds: item.genre_ids || [],
  };
};

// Converts English digits to Persian
export const toPersianDigits = (n) =>
  String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
