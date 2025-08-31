import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import Chatbot from './components/Chatbot';

function App() {
  const [watchlist, setWatchlist] = useState([]);
  const [showWatchlistOnly, setShowWatchlistOnly] = useState(false);
  const [movieCards, setMovieCards] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const handleMovies = (movies) => setMovieCards([...movies]);
  const handleSearch = (movies) => setFilteredMovies(movies);

  useEffect(() => {
    if (showWatchlistOnly) {
      const filtered = movieCards.filter((movie) =>
        watchlist.some((m) => m._id === movie._id)
      );
      setFilteredMovies(filtered);
    } else {
      setFilteredMovies(movieCards);
    }
  }, [showWatchlistOnly, watchlist, movieCards]);

  const toggleWatchlist = (movie) => {
    setWatchlist((prev) => {
      const isInList = prev.some((m) => m._id === movie._id);
      return isInList ? prev.filter((m) => m._id !== movie._id) : [...prev, movie];
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <Navbar
        toggleTheme={() => setIsDarkMode((prev) => !prev)}
        isDarkMode={isDarkMode}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <SearchBar
                onDataFetched={handleSearch}
                watchlist={watchlist}
                isShown={showWatchlistOnly}
              />

              <div className="flex justify-center my-4">
                <button
                  onClick={() => setShowWatchlistOnly((prev) => !prev)}
                  className="py-1.5 px-4 border border-gray-600 dark:border-purple-300 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  {showWatchlistOnly ? "Show All Movies" : "Show My Watchlist"}
                </button>
              </div>

              <div className="flex flex-wrap justify-center gap-4 px-4">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie._id}
                    title={movie.Title}
                    genre={movie.Genre}
                    year={movie.Year}
                    rated={movie.Rated}
                    runtime={movie.Runtime}
                    director={movie.Director}
                    actors={movie.Actors}
                    plot={movie.Plot}
                    language={movie.Language}
                    released={movie.Released}
                    image={movie.imageURL}
                    youtubeUrl={movie.youtubeUrl}
                    isInWatchlist={watchlist.some((m) => m._id === movie._id)}
                    onToggleWatchlist={() => toggleWatchlist(movie)}
                  />
                ))}
              </div>

              <div className="p-6"></div>
            </>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Chatbot/> 
    </div>
  );
}

export default App;
