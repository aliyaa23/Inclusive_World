const mongoose = require("mongoose");

const movieSchema = mongoose.Schema({
  Title: {
    type: String,
    required: [true, "Title is required"],
  },
  Year: {
    type: String,
    required: [true, "Year is required"],
  },
  Rated: {
    type: String,
    required: [true, "Rated is required"],
  },
  Released: {
    type: String,
    required: [true, "Released date is required"],
  },
  Runtime: {
    type: String,
    required: [true, "Runtime is required"],
  },
  Genre: {
    type: String,
    required: [true, "Genre is required"],
  },
  Director: {
    type: String,
    required: [true, "Director is required"],
  },
  Actors: {
    type: String,
    required: [true, "Actors are required"],
  },
  Plot: {
    type: String,
    required: [true, "Plot is required"],
  },
  Language: {
    type: String,
    required: [true, "Language is required"],
  },
  imageURL: {
    type: String,
    required: [true, "Image URL is required"],
  },
  impRating: {
    type: String,
    required: [true, "Important rating is required"],
  },
});

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
