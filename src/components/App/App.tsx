import { SearchBar } from "@/components/SearchBar/SearchBar";
import styles from "./App.module.css";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { fetchMovies } from "@/services/movieService";
import type { Movie } from "@/types/movie";
import { useState } from "react";
import { toast, Toaster } from "sonner";
import { MovieModal } from "@/components/MovieModal/MovieModal";

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchMovies = async (query: string) => {
    setMovies([]);
    setIsError(false);
    setIsLoading(true);
    try {
      const res = await fetchMovies(query);
      if (res.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }
      setMovies(res);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  function selectMovie(movie: Movie) {
    setSelectedMovie(movie);
  }
  function closeModal() {
    setSelectedMovie(null);
  }

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={selectMovie} />
        )}
      </main>
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      <Toaster />
    </div>
  );
}
