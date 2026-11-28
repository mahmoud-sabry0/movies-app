import { useEffect, useState } from "react"
import "./MovieList.css"
import MovieCard from "../MovieCard/MovieCard"

const RATINGS = [8, 7, 6]

export default function MovieList({ type, title, emoji }) {
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState({ by: "default", order: "asc" })

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${type}?language=en-US&page=1`, {
      headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.statusText)))
      .then((data) => setMovies(data.results))
      .catch(() => setError("Failed to load movies"))
  }, [type])

  const handleSort = (e) => setSort({ ...sort, [e.target.name]: e.target.value })

  const shown = movies.filter((m) => m.vote_average >= minRating)
  if (sort.by !== "default") {
    const dir = sort.order === "asc" ? 1 : -1
    shown.sort((a, b) => (a[sort.by] > b[sort.by] ? dir : -dir))
  }

  return (
    <section className="movie_list" id={type}>
      <header className="movie_list_header">
        <h2 className="movie_list_heading">
          {title} <span>{emoji}</span>
        </h2>

        <div className="movie_list_fs">
          <ul className="movie_filter">
            {RATINGS.map((r) => (
              <li
                key={r}
                className={`movie_filter_item ${minRating === r ? "active" : ""}`}
                onClick={() => setMinRating(minRating === r ? 0 : r)}
              >
                {r}+ Star
              </li>
            ))}
          </ul>

          <select name="by" value={sort.by} onChange={handleSort} className="movie_sorting">
            <option value="default">SortBy (default)</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>

          <select name="order" value={sort.order} onChange={handleSort} className="movie_sorting">
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </header>

      {error && <p className="movie_list_msg">{error}</p>}

      <div className="movie_cards">
        {shown.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  )
}
