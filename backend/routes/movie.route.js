const express = require("express");
const Movie = require("../models/movie.model.js");
const router = express.Router();
const {
  getMovies,
  filterMovies,
  deleteMovie,
  addMovie,
} = require("../controllers/movie.controller.js");

router.get("/", getMovies);
router.get("/:searchTerms", filterMovies);
router.delete("/:id", deleteMovie);
router.post("/", addMovie);
module.exports = router;
