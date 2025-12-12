import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const res = await getPopularMovies();
      setMovies(res.results || []);
      setIsSearching(false);
    } catch (error) {
      console.error("Error loading movies:", error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (text) => {
    if (text === "") {
      loadMovies();
    } else {
      try {
        setLoading(true);
        setIsSearching(true);
        const res = await searchMovies(text);
        setMovies(res.results || []);
      } catch (error) {
        console.error("Error searching movies:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="fw-bold">Welcome.</h1>
            <h3>Millions of movies to discover. Explore now.</h3>
            <div className="mt-4">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </div>

      {/* Movies Section */}
      <div className="movies-section">
        <div className="container">
          <h2 className="section-title">
            {isSearching ? "Search Results" : "Popular Movies"}
          </h2>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
            </div>
          ) : movies.length > 0 ? (
            <div className="movie-grid fade-in">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <h4 className="text-muted">No movies found. Try a different search.</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
