const express = require("express");
const Review = require("../models/review.model.js");
const router = express.Router();
const {getReviews, getReview, updateReview, deleteReview, createReview} = require("../controllers/review.controller.js");

router.get("/", getReviews);
router.get("/:id", getReview);
router.put("/:id", updateReview);
router.delete("/:id", deleteReview);
router.post("/", createReview)

module.exports = router;