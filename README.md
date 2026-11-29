# 🎬 MovieManiac

A fast, modern movie browser built with React and Vite. Explore **Popular**, **Top Rated** and **Upcoming** movies from [TMDB](https://www.themoviedb.org/), filter by rating, sort the results, and switch between dark and light themes.

**Live demo:** [mahmoud-sabry0.github.io/movies-app](https://mahmoud-sabry0.github.io/movies-app/)

![MovieManiac screenshot](screenshot.png)

## Features

- 🔥 Three sections: Popular, Top Rated and Upcoming
- ⭐ Rating filters: 8+, 7+ and 6+ stars
- ↕️ Sort by date or rating, ascending or descending
- 🌗 Dark / light theme toggle
- 🎞️ Movie cards with poster, title, release date, rating and overview, linking to the TMDB page
- ⏳ Loading and error states
- 📱 Responsive grid layout

## Tech Stack

| Area    | Tech                                   |
| ------- | -------------------------------------- |
| UI      | React, plain CSS                       |
| Build   | Vite                                   |
| Linting | Oxlint                                 |
| Data    | [TMDB API](https://developer.themoviedb.org/) |
| Hosting | GitHub Pages                           |

## Project Structure

```
src/
├── components/
│   ├── Navbar/      # Logo, theme toggle, section links
│   ├── MovieList/   # Fetching, filtering and sorting
│   └── MovieCard/   # Single movie card
├── App.jsx
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js 18+
- A TMDB API Read Access Token — get one from your [TMDB account settings](https://www.themoviedb.org/settings/api)

### Run locally

```bash
git clone https://github.com/mahmoud-sabry0/movies-app.git
cd movies-app
npm install
```

Create a `.env` file in the project root:

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token
```

Then start the dev server:

```bash
npm run dev
```

### Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the dev server           |
| `npm run build`   | Production build to `dist/`    |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Lint with Oxlint               |

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Mahmoud Sabry** — [GitHub](https://github.com/mahmoud-sabry0)
