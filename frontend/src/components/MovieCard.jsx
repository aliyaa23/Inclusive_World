import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function MovieCard({
  title,
  genre,
  image,
  year,
  rated,
  runtime,
  director,
  actors,
  plot,
  language,
  released,
  isInWatchlist,
  onToggleWatchlist,
  onDataFetched,
  youtubeUrl,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [moviesList, setMoviesList] = useState([]);
  const sentDataRef = useRef(null);

  useEffect(() => {
    const getMovies = async () => {
      try {
        const response = await axios.get("http://localhost:3000/primeora/movies/");
        setMoviesList(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching Movie");
      } finally {
        setLoading(false);
      }
    };
    getMovies();
  }, []);

  useEffect(() => {
    const shouldSend = JSON.stringify(moviesList) !== JSON.stringify(sentDataRef.current);
    if (moviesList.length > 0 && shouldSend && typeof onDataFetched === "function") {
      onDataFetched([...moviesList]);
      sentDataRef.current = [...moviesList];
    }
  }, [moviesList, onDataFetched]);

  if (loading) return <p>Loading movie data...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div
        className={`group w-52 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white p-4 rounded-lg shadow-md transition-transform duration-300 ease-in-out relative overflow-hidden ${
          isHovered ? "scale-125 z-30" : ""
        }`}
      >
        <div>
          <img
            src={image}
            alt={title}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-full h-72 object-cover rounded-md mb-2 transition-opacity duration-300"
          />
        </div>

        <button
          onClick={onToggleWatchlist}
          className="mt-4 px-3 py-1 text-md border border-gray-500 rounded hover:bg-gray-100 dark:hover:bg-gray-600 mx-auto block"
        >
          {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        </button>

        {isHovered && (
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="absolute inset-0 bg-white dark:bg-gray-800 text-sm p-4 rounded-lg shadow-lg z-40 flex flex-col justify-between animate-fade-in"
          >
            <div className="overflow-y-auto">
              <h3 className="text-lg font-semibold mb-2 text-center">{title}</h3>
              <p><strong>Genre:</strong> {genre}</p>
              <p><strong>Year:</strong> {year}</p>
              <p><strong>Rated:</strong> {rated}</p>
              <p><strong>Runtime:</strong> {runtime}</p>
              <p><strong>Director:</strong> {director}</p>
              <p><strong>Actors:</strong> {actors}</p>
              <p><strong>Plot:</strong> {plot}</p>
              <p><strong>Language:</strong> {language}</p>
              <p><strong>Released:</strong> {released}</p>
            </div>
            {youtubeUrl && (
              <button
                onClick={() => setShowTrailer(true)}
                className="text-blue-500 hover:underline mt-3 text-center"
              >
                Watch Trailer
              </button>
            )}
          </div>
        )}
      </div>

      {showTrailer && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="w-full max-w-3xl aspect-video relative"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="w-full h-full rounded-lg"
              src={youtubeUrl.replace("watch?v=", "embed/") + "?autoplay=1"}
              title="YouTube trailer"
              allow="autoplay; fullscreen"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-2 right-2 text-white text-xl font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default MovieCard;
