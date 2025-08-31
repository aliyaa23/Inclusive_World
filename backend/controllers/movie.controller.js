const Movie = require("../models/movie.model.js");

const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find({});
    // console.log("Movies in the get movies function:", movies);
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const filterMovies = async (req, res) => {
  try {
    const {
      searchText = "",
      gen = "",
      lang = "",
    } = JSON.parse(req.params.searchTerms);
    console.log("Search terms after parsing:", { searchText, gen, lang });

    const query = {};

    if (searchText && searchText !== "") {
      query.Title = { $regex: "^" + searchText, $options: "i" };
    }
    if (gen && gen !== "") {
      query.Genre = { $regex: gen, $options: "i" };
    }
    if (lang && lang !== "") {
      query.Language = { $regex: lang, $options: "i" };
    }
    console.log("Query object is:", query);
    const movies = await Movie.find(query);
    console.log("Movies in the filter movies function:", movies.length);

    if (!movies) {
      res.status(404).json({ message: "Movies does not exist" });
    }
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(200).json(movie);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMovies,
  filterMovies,
  deleteMovie,
  addMovie,
};
