import "./MovieCard.scss";

export default function MovieCard({
  movie
}) {
  return (
    <div className="movie-card">

      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.Title}
      />

      <div className="movie-card__body">

        <h3>
          {movie.Title}
        </h3>

        <span>
          {movie.Year}
        </span>

      </div>

    </div>
  );
}