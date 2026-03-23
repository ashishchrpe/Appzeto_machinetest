import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  duration: { type: Number, required: true },
  genre: { type: String, required: true },
  releaseDate: { type: Date, required: true },
  cast: { type: [String], required: true },
  language: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Movie", movieSchema);