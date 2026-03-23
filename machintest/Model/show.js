import mongoose from "mongoose";

const seatSchema = new mongoose.Schema({
  seatNumber: Number,
  isBooked: { type: Boolean, default: false },
  lockedBy: { type: String, default: null },
  lockExpiry: { type: Date, default: null }
});

const showSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
  time: { type: String, required: true },
  totalSeats: { type: Number, required: true },
  seats: [seatSchema]
}, { timestamps: true });

export default mongoose.model("Show", showSchema);