import Movie from "../Model/movie.js";
import Shows from "../Model/show.js";

// All Movies
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Single Movie
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Shows by Movie
export const getShowsByMovie = async (req, res) => {
  try {
    const show = await Shows.find({ movieId: req.params.id });
    res.json(show);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Single Show (IMPORTANT)
export const getShowById = async (req, res) => {
  try {
    const show = await Shows.findById(req.params.id);

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    res.json(show);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};