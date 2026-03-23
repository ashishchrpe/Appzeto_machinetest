import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// CREATE MOVIE
export const createMovie = (data) =>
  API.post("/admin/movies", data);

// CREATE SHOW
export const createShow = (data) =>
  API.post("/admin/shows", data);

// GET MOVIES
export const getMovies = () =>
  API.get("/admin/movies");

// GET SHOWS
export const getShows = () =>
  API.get("/admin/shows");