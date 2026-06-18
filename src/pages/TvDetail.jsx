import { useParams } from "react-router-dom";
import MediaDetail from "./MediaDetail";
import { getTVDetail } from "../api/tmdb";

// Thin wrapper: tv variant of the shared media detail page.
export default function TvDetail() {
  const { id } = useParams();
  return <MediaDetail id={id} type="tv" fetcher={getTVDetail} />;
}
