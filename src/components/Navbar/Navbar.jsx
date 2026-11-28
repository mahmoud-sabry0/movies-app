import { useEffect, useState } from "react"
import "./Navbar.css"

const LINKS = [
  { id: "popular", title: "Popular", emoji: "🔥" },
  { id: "top_rated", title: "Top Rated", emoji: "🌟" },
  { id: "upcoming", title: "Upcoming", emoji: "🥳" },
]

export default function Navbar() {
  const [active, setActive] = useState("popular")
  const [light, setLight] = useState(() => localStorage.getItem("theme") === "light")

  useEffect(() => {
    document.body.classList.toggle("light", light)
    localStorage.setItem("theme", light ? "light" : "dark")
  }, [light])

  return (
    <nav className="navbar">
      <h1 className="navbar_logo">MovieManiac</h1>

      <div className="navbar_links">
        <label className="theme_toggle" title="Dark / Light">
          <input type="checkbox" checked={!light} onChange={() => setLight(!light)} />
          <span className="theme_slider">
            <span className="theme_icon">☀</span>
            <span className="theme_icon">☾</span>
          </span>
        </label>

        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? "active" : ""} onClick={() => setActive(l.id)}>
            {l.title} <span className="navbar_emoji">{l.emoji}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
