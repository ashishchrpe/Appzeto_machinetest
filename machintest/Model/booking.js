// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema({
//   showId: { type: mongoose.Schema.Types.ObjectId, ref: "Show" },
//   movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie" },
//   userId: { type: String, required: true },
//   seats: { type: [Number], required: true },
//   totalPrice: Number
// }, { timestamps: true });

// export default mongoose.model("Booking", bookingSchema);


import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  showId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Show",
    required: true
  },

  movieId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Movie",
    required: true
  },

  movieTitle: {            // 🔥 NEW FIELD
    type: String,
    required: true
  },

  userId: { 
    type: String, 
    required: true 
  },

  seats: { 
    type: [Number], 
    required: true 
  },

  totalPrice: { 
    type: Number,
    required: true
  }

}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);