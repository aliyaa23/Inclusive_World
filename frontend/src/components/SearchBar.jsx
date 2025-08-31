import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function SearchBar({ onDataFetched, watchlist, isShown }) {
  const [searchBarInput, setSearchBarInput] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const Genres = [
    "Action",
    "Adventure",
    "Comedy",
    "Drama",
    "Fantasy",
    "Horror",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "Western",
    "Animation",
    "Documentary",
    "Family",
    "Crime",
    "History",
    "Musical",
    "War",
    "Biography",
    "Sport",
    "Music",
    "Short",
    "Reality-TV",
  ];
  const languages = [
    "English",
    "Hindi",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Japanese",
    "Korean",
    "Italian",
    "Portuguese",
    "Russian",
    "Arabic",
    "Turkish",
    "Dutch",
    "Swedish",
    "Norwegian",
  ];
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const sentDataRef = useRef(null);

  const searchBarChange = (searchtext) => {
    setSearchBarInput(searchtext);
  };

  useEffect(() => {
    const filterMovies = async () => {
      if (watchlist.length > 0 && isShown) {
        let filtered = watchlist;
        if (searchBarInput !== "") {
          filtered = watchlist.filter((movie) =>
            movie.Title.toLowerCase().startsWith(searchBarInput.toLowerCase())
          );
        }
        if (selectedGenre !== "") {
          filtered = watchlist.filter((movie) =>
            movie.Genre.includes(selectedGenre)
          );
        }
        if (selectedLanguage !== "") {
          filtered = watchlist.filter((movie) =>
            movie.Language.includes(selectedLanguage)
          );
        }
        setFilteredMovies(filtered);
        onDataFetched(filtered);
        return;
      }
      try {
        const searchTerms = {
          searchText: searchBarInput,
          gen: selectedGenre,
          lang: selectedLanguage,
        };
        const searchTermsString = JSON.stringify(searchTerms);
        const response = await axios.get(
          "http://localhost:3000/primeora/movies/" + searchTermsString
        );
        onDataFetched(response.data);
        setFilteredMovies(response.data);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setError(err.response?.data?.message || "Error searching Movie");
      } finally {
        setLoading(false);
      }
    };
    filterMovies();
  }, [searchBarInput, selectedGenre, selectedLanguage, isShown, onDataFetched, watchlist]);
  useEffect(() => {
    const shouldSend =
      JSON.stringify(filteredMovies) !== JSON.stringify(sentDataRef.current);
    if (
      filteredMovies.length > 0 &&
      shouldSend &&
      typeof onDataFetched === "function"
    ) {
      onDataFetched([...filteredMovies]);
      sentDataRef.current = [...filteredMovies];
    }
  }, [filteredMovies, onDataFetched]);

  const selectGenre = (event) => {
    setSelectedGenre(event.target.value);
  };
  const selectLanguage = (event) => {
    setSelectedLanguage(event.target.value);
  };

  return (
    <>
      <div className="flex flex-col items-center gap-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg max-w-md mx-auto">
          <input
            type="text"
            className="w-full px-4 py-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
            placeholder="Search..."
            value={searchBarInput}
            onChange={(event) => searchBarChange(event.target.value)}
          />
  <div className="flex gap-3 w-full">
    <select
      onChange={selectGenre}
      className="flex-1 px-3 py-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
    >
      <option value="">All Genres</option>
      {Genres.map((genre) => (
        <option key={genre} value={genre}>
          {genre}
        </option>
      ))}
    </select>
    <select
      onChange={selectLanguage}
      className="flex-1 px-3 py-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
    >
      <option value="">All Languages</option>
      {languages.map((language) => (
        <option key={language} value={language}>
          {language}
        </option>
      ))}
    </select>
  </div>
</div>

    </>
  );
}

export default SearchBar;
