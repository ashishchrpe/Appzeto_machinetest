import Movie from "../Model/movie.js";
import Show from "../Model/show.js";

// Create Movie
export const createMovie = async (req, res) => {
  try {
    const { title, description, duration, genre, releaseDate, cast, language } = req.body;

    if (!title || !description || !duration || !genre || !releaseDate || !cast?.length || !language) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const movie = await Movie.create(req.body);
    res.status(201).json(movie);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Movies
export const getMoviesAdmin = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create Show
export const createShow = async (req, res) => {
  try {
    const { movieId, time, totalSeats } = req.body;

    if (!movieId || !time || !totalSeats) {
      return res.status(400).json({ message: "All fields required" });
    }

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const seats = [];
    for (let i = 1; i <= totalSeats; i++) {
      seats.push({ seatNumber: i });
    }

    const show = await Show.create({ movieId, time, totalSeats, seats });

    res.status(201).json(show);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Shows
export const getShowsAdmin = async (req, res) => {
  try {
    const shows = await Show.find().populate("movieId");
    res.json(shows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};