import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "f7c39c3f3a50c1349e2ebca17eb80b17";
const BASE_URL = "https://api.themoviedb.org/3";

const getMovieDetails = async (id) => {
  const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  return await response.json();
};

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const res = await getMovieDetails(id);
        setMovie(res);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container py-5 text-center">
        <h2>Movie not found</h2>
        <Link to="/" className="btn-tmdb mt-3">Back to Home</Link>
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "";
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "";

  return (
    <div>
      <div
        className="movie-details-hero"
        style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : "none" }}
      >
        <div className="movie-details-overlay">
          <div className="container">
            <div className="movie-details-content">
              <div className="movie-details-poster">
                {posterUrl ? (
                  <img src={posterUrl} alt={movie.title} />
                ) : (
                  <div style={{ width: "100%", paddingTop: "150%", background: "#dbdbdb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    No Image
                  </div>
                )}
              </div>

              <div className="movie-details-info">
                <h1 className="movie-details-title">
                  {movie.title}{" "}
                  {releaseYear && (
                    <span className="movie-details-year">({releaseYear})</span>
                  )}
                </h1>

                <div className="movie-details-meta">
                  {movie.release_date && (
                    <span>{new Date(movie.release_date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                  )}
                  {movie.genres && movie.genres.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{movie.genres.map((g) => g.name).join(", ")}</span>
                    </>
                  )}
                  {runtime && (
                    <>
                      <span>•</span>
                      <span>{runtime}</span>
                    </>
                  )}
                </div>

                <div className="movie-details-rating">
                  <div className="rating-circle">{rating}</div>
                  <span className="fw-semibold">User Score</span>
                </div>

                {movie.tagline && (
                  <p className="movie-details-tagline">"{movie.tagline}"</p>
                )}

                <div className="movie-details-overview">
                  <h3>Overview</h3>
                  <p>{movie.overview || "No overview available."}</p>
                </div>

                {movie.genres && movie.genres.length > 0 && (
                  <div className="movie-details-genres">
                    {movie.genres.map((genre) => (
                      <span key={genre.id} className="genre-badge">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4">
                  <Link to="/" className="btn-tmdb">
                    ← Back to Movies
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information Section */}
      <div className="container py-5">
        <div className="row">
          <div className="col-md-8">
            <h3 className="mb-4">Additional Information</h3>
            <div className="row">
              {movie.budget > 0 && (
                <div className="col-md-6 mb-3">
                  <strong>Budget:</strong>
                  <p>${movie.budget.toLocaleString()}</p>
                </div>
              )}
              {movie.revenue > 0 && (
                <div className="col-md-6 mb-3">
                  <strong>Revenue:</strong>
                  <p>${movie.revenue.toLocaleString()}</p>
                </div>
              )}
              {movie.status && (
                <div className="col-md-6 mb-3">
                  <strong>Status:</strong>
                  <p>{movie.status}</p>
                </div>
              )}
              {movie.original_language && (
                <div className="col-md-6 mb-3">
                  <strong>Original Language:</strong>
                  <p>{movie.original_language.toUpperCase()}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
