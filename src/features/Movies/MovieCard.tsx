import { useEffect, useState } from "react";

type Movie = {
  id: number;
  title: string;
  director: string;
  year: number;
  watched: boolean;
};

type Props = {
  movie: Movie;
  onDelete: (id: number) => void;
  onToggleWatched: (id: number, watched: boolean) => void;
};

const OMDB_KEY = "eabcc3c0";

export default function MovieCard({ movie, onDelete, onToggleWatched }: Props) {
  const [poster, setPoster] = useState<string | null>(null);

  useEffect(() => {
    const url = `https://www.omdbapi.com/?t=${encodeURIComponent(movie.title)}&y=${movie.year}&apikey=${OMDB_KEY}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.Poster && data.Poster !== "N/A") {
          setPoster(data.Poster);
        }
      });
  }, [movie.title, movie.year]);

  return (
    <div className="movie-card">
      {poster && <img src={poster} alt={`${movie.title} poster`} className="movie-poster" />}
      <h2>{movie.title}</h2>
      <p>Director: {movie.director}</p>
      <p>Year: {movie.year}</p>
      <p>Status: {movie.watched ? "Watched" : "Not watched"}</p>

      <button onClick={() => onToggleWatched(movie.id, movie.watched)}>
        {movie.watched ? "Mark as not watched" : "Mark as watched"}
      </button>

      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </div>
  );
}
