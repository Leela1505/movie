import React, { useState } from "react";
import "./App.css";

const API_URL = "https://www.omdbapi.com/?apikey=YOUR_KEY&s=";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMovies = async (title) => {
    if (!title) return;

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}${title}`);
      const data = await res.json();

      setMovies(data.Search || []);
    } catch (error) {
      console.log("Error fetching movies:", error);
    }

    setLoading(false);
  };

  return (
    <div className="main-container">
      <h1 className="heading">🎬 Movie Explorer</h1>

      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="search-button" onClick={() => fetchMovies(search)}>
          Search
        </button>
      </div>

      {/* Loading Spinner */}
      {loading && <div className="loader"></div>}

      {/* Movie Grid */}
      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/400"
                }
                alt={movie.Title}
                className="poster"
              />

              <div className="movie-info">
                <h3 className="movie-title">{movie.Title}</h3>
                <p className="year">{movie.Year}</p>
              </div>
            </div>
          ))
        ) : (
          !loading && (
            <h2 className="no-results">🔍 No Movies Found — Try a Different Title</h2>
          )
        )}
      </div>
    </div>
  );
}

export default App;
