import express from "express";
import {
  getMovies,
  getMovieById,
  getShowsByMovie,
  getShowById
} from "../Controllers/movie.controller.js";

const router = express.Router();

router.get("/movies", getMovies);
router.get("/movies/:id", getMovieById);
router.get("/shows/movie/:id", getShowsByMovie);
router.get("/show/:id", getShowById);

export default router;