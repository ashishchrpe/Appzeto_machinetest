import express from "express";
import {
  createMovie,
  createShow,
  getMoviesAdmin,
  getShowsAdmin
} from "../Controllers/admin.controller.js";

const router = express.Router();

router.post("/movies", createMovie);
router.get("/movies", getMoviesAdmin);
router.post("/shows", createShow);
router.get("/shows", getShowsAdmin);

export default router;