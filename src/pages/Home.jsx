import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

const API_KEY = "f7c39c3f3a50c1349e2ebca17eb80b17";
const BASE_URL = "https://api.themoviedb.org/3";

const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  return await response.json();
};

const searchMovies = async (query) => {
  const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
  return await response.json();
};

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
