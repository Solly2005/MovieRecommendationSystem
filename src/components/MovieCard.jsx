import { motion } from "framer-motion";

export default function MovieCard({ movie, isFavorite, onToggleFavorite, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="glass-card overflow-hidden cursor-pointer group"
      onClick={onClick}
      id={`movie-card-${movie.id}`}
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(movie.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 hover:bg-black/60 transition-all duration-200 z-10"
          id={`favorite-btn-${movie.id}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`w-5 h-5 transition-colors duration-200 ${
              isFavorite
                ? "fill-red-500 stroke-red-500"
                : "fill-transparent stroke-white hover:stroke-red-400"
            }`}
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Rating badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-primary-500/90 backdrop-blur-sm text-white text-xs font-bold">
          ⭐ {movie.rating}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-base text-gray-900 dark:text-white truncate mb-1">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">{movie.year}</span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
            {movie.genre}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
