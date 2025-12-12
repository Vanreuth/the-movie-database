import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const getRatingClass = (rating) => {
    if (rating >= 7.5) return "high";
    if (rating >= 6.0) return "medium";
    return "low";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-card-image">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#dbdbdb", color: "#999" }}>
            No Image
          </div>
        )}
        <div className={`movie-rating ${getRatingClass(movie.vote_average)}`}>
          {rating}
        </div>
      </div>
      <div className="movie-card-body">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-date">{formatDate(movie.release_date)}</p>
      </div>
    </Link>
  );
}
