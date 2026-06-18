import { useParams } from "react-router-dom";
import MediaDetail from "./MediaDetail";
import { getMovieDetail } from "../api/tmdb";

// Thin wrapper: movie variant of the shared media detail page.
export default function MovieDetail() {
  const { id } = useParams();
  return <MediaDetail id={id} type="movie" fetcher={getMovieDetail} />;
}
