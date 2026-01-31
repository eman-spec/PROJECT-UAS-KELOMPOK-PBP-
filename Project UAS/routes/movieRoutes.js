const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");

// Pastikan penulisan fungsi di belakang titik (.) sama dengan di controller
router.get("/", movieController.displayMovies);
router.get("/search", movieController.search);

// Endpoint kategori lainnya
router.get("/movie/popular", movieController.displayMovies);
router.get("/movie/top_rated", movieController.displayMovies);
router.get("/tv/popular", movieController.displayMovies);
router.get("/movie/upcoming", movieController.displayMovies);

module.exports = router;