import { useEffect, useState } from "react";
import MovieCard from "./features/Movies/MovieCard";

type Movie = {
  id: number;
  title: string;
  director: string;
  year: number;
  watched: boolean;
};
import MovieForm from "./features/Movies/MovieForm";
import "./App.css";

const API = "http://localhost:3001/movies";

type Filter = "all" | "watched" | "unwatched";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  // Fetch all movies when the app first loads
  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data: Movie[]) => {
        setMovies(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  // Add a new movie via POST
  async function handleAdd(title: string, director: string, year: number) {
    const newMovie = { title, director, year, watched: false };

    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMovie),
    });

    const created: Movie = await res.json();
    setMovies((prev) => [...prev, created]);
  }

  // Delete a movie via DELETE
  async function handleDelete(id: number) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setMovies((prev) => prev.filter((m) => m.id !== id));
  }

  // Toggle watched status via PATCH
  async function handleToggleWatched(id: number, currentWatched: boolean) {
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ watched: !currentWatched }),
    });

    const updated: Movie = await res.json();
    setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
  }

  // Apply filter and search before rendering
  const visibleMovies = movies
    .filter((m) => {
      if (filter === "watched") return m.watched;
      if (filter === "unwatched") return !m.watched;
      return true;
    })
    .filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));

  const watchedCount = movies.filter((m) => m.watched).length;
  const unwatchedCount = movies.length - watchedCount;

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>Something went wrong while loading the movies.</p>;

  return (
    <div className="app">
      <h1>Personal Movie Library</h1>

      {/* Stats */}
      <div className="stats">
        <span>Total: {movies.length}</span>
        <span>Watched: {watchedCount}</span>
        <span>Unwatched: {unwatchedCount}</span>
      </div>

      {/* Search */}
      <input
        className="search"
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter buttons */}
      <div className="filters">
        <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
          All
        </button>
        <button className={filter === "watched" ? "active" : ""} onClick={() => setFilter("watched")}>
          Watched
        </button>
        <button className={filter === "unwatched" ? "active" : ""} onClick={() => setFilter("unwatched")}>
          Unwatched
        </button>
      </div>

      {/* Movie list */}
      <div className="movie-list">
        {visibleMovies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          visibleMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onDelete={handleDelete}
              onToggleWatched={handleToggleWatched}
            />
          ))
        )}
      </div>

      <MovieForm onAdd={handleAdd} />
    </div>
  );
}
