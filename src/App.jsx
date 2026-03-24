import { useState, useMemo, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeContext";
import movies from "./data/movies";
import MovieCard from "./components/MovieCard";
import Modal from "./components/Modal";

function App() {
  const { darkMode, toggleDarkMode } = useTheme();

  // Search state (persisted)
  const [searchQuery, setSearchQuery] = useState(() => {
    return localStorage.getItem("movieDashboard_searchQuery") || "";
  });

  // Favorites state (persisted)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("movieDashboard_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Selected movie for modal
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Handle search with persistence
  const handleSearch = useCallback((e) => {
    const value = e.target.value;
    setSearchQuery(value);
    localStorage.setItem("movieDashboard_searchQuery", value);
  }, []);

  // Toggle favorite with persistence
  const toggleFavorite = useCallback((movieId) => {
    setFavorites((prev) => {
      const next = prev.includes(movieId)
        ? prev.filter((id) => id !== movieId)
        : [...prev, movieId];
      localStorage.setItem("movieDashboard_favorites", JSON.stringify(next));
      return next;
    });
  }, []);

  // Filtered movies
  const filteredMovies = useMemo(() => {
    if (!searchQuery.trim()) return movies;
    const query = searchQuery.toLowerCase();
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query) ||
        movie.year.toString().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      {/* Sticky Header */}
      <header className="glass-header sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <span className="text-xl">🎬</span>
              </div>
              <h1 className="text-xl font-extrabold text-gray-900 dark:text-white hidden sm:block">
                MovieHub
              </h1>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-xl mx-auto relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search movies by title, genre, or year..."
                value={searchQuery}
                onChange={handleSearch}
                className="search-input !pl-12"
                id="search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    localStorage.setItem("movieDashboard_searchQuery", "");
                  }}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  id="clear-search-btn"
                  aria-label="Clear search"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="btn-theme-toggle"
              id="theme-toggle-btn"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results info */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredMovies.length === movies.length
              ? `Showing all ${movies.length} movies`
              : `Found ${filteredMovies.length} movie${filteredMovies.length !== 1 ? "s" : ""}`}
          </p>
          {favorites.length > 0 && (
            <p className="text-sm text-red-500 dark:text-red-400 font-medium">
              ❤️ {favorites.length} favorite{favorites.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Movie Grid */}
        {filteredMovies.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={favorites.includes(movie.id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={() => setSelectedMovie(movie)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">
              No movies found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try a different search term
            </p>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/50 dark:border-gray-700/50 mt-12 py-6">
        <p className="text-center text-sm text-gray-400 dark:text-gray-500">
          MovieHub Dashboard — Lab 5 &copy; {new Date().getFullYear()}
        </p>
      </footer>

      {/* Modal */}
      <Modal
        movie={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}

export default App;
