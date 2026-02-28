/**
 * DAY 9: Movie Search App
 * 
 * Topics covered:
 * 
 * - API integration
 *   Making HTTP requests to external APIs (like REST APIs) to fetch and display data.
 *   Using libraries like axios or fetch to communicate with backend services.
 * 
 * - Debouncing
 *   Delaying API calls until the user stops typing for a specified time.
 *   Reduces unnecessary network requests and improves performance.
 * 
 * - Loading states
 *   Managing and displaying loading indicators while async operations (like API calls)
 *   are in progress, improving user experience.
 * 
 * - Error handling
 *   Catching and handling errors from async operations, displaying user-friendly
 *   error messages when things go wrong.
 * 
 * - Async operations
 *   Handling asynchronous code (promises, async/await) in React components,
 *   typically using useEffect for data fetching.
 */

import { useState, useEffect } from "react";
import axios from "axios";

const API_KEY = "8156cc9a"; // "YOUR_OMDB_API_KEY"; // get free key from omdbapi.com

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔁 Runs whenever query changes
  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      return;
    }

    // ⏳ Debounce: wait 500ms before calling API
    const timer = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // 🎬 Fetch movies from OMDB
  const fetchMovies = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
      );

      if (response.data.Response === "True") {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
        setError(response.data.Error);
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "2rem" }}>
      <h2>🎬 Movie Search App</h2>

      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: "10px", fontSize: "16px" }}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginTop: "1rem" }}>
        {movies.map((movie) => (
          <div key={movie.imdbID} style={{ marginBottom: "10px" }}>
            <strong>{movie.Title}</strong> ({movie.Year})
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieSearch;


