import "./MovieCard.css"

export default function MovieCard({ movie }) {
  const { id, title, release_date, vote_average, poster_path, overview } = movie

  return (
    <a href={`https://www.themoviedb.org/movie/${id}`} target="_blank" rel="noreferrer" className="movie_card">
      <img
        src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : "https://placehold.co/400x600?text=No+Image"}
        alt={title}
        className="movie_poster"
        loading="lazy"
      />

      <div className="movie_details">
        <h3 className="movie_details_heading">{title}</h3>
        <div className="movie_date_rate">
          <p>{release_date}</p>
          <p className="movie_rate">
            {vote_average.toFixed(1)} <span>⭐</span>
          </p>
        </div>
        <p className="movie_description">
          {overview.length > 100 ? overview.slice(0, 100) + "..." : overview}
        </p>
      </div>
    </a>
  )
}
