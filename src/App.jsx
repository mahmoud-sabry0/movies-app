import "./App.css"
import Navbar from "./components/Navbar/Navbar"
import MovieList from "./components/MovieList/MovieList"

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <MovieList type="popular" title="Popular" emoji="🔥" />
        <MovieList type="top_rated" title="Top Rated" emoji="🌟" />
        <MovieList type="upcoming" title="Upcoming" emoji="🥳" />
      </main>
    </div>
  )
}
