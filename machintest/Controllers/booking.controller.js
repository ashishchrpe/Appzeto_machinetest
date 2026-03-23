// import Show from "../Model/show.js";
// import Booking from "../Model/booking.js";
// import { calculatePrice } from "../util/price.js";

// // Lock Seats
// export const lockSeats = async (req, res) => {
//   try {
//     const { showId, seats, userId } = req.body;

//     if (!showId || !seats?.length || !userId) {
//       return res.status(400).json({ message: "Invalid data" });
//     }

//     const show = await Show.findById(showId);
//     if (!show) {
//       return res.status(404).json({ message: "Show not found" });
//     }

//     const now = new Date();
//     const unavailable = [];

//     show.seats.forEach(seat => {
//       if (seats.includes(seat.seatNumber)) {
//         if (
//           seat.isBooked ||
//           (seat.lockedBy &&
//             seat.lockExpiry > now &&
//             seat.lockedBy !== userId)
//         ) {
//           unavailable.push(seat.seatNumber);
//         }
//       }
//     });

//     if (unavailable.length) {
//       return res.status(409).json({
//         message: "Seats unavailable",
//         unavailable
//       });
//     }

//     show.seats.forEach(seat => {
//       if (seats.includes(seat.seatNumber)) {
//         seat.lockedBy = userId;
//         seat.lockExpiry = new Date(now.getTime() + 2 * 60000);
//       }
//     });

//     await show.save();

//     res.json({ message: "Seats locked" });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // Book Seats
// export const bookSeats = async (req, res) => {
//   try {
//     const { showId, seats, userId } = req.body;

//     const show = await Show.findById(showId);
//     if (!show) {
//       return res.status(404).json({ message: "Show not found" });
//     }

//     const now = new Date();

//     for (let s of seats) {
//       const seat = show.seats.find(se => se.seatNumber === s);

//       if (!seat || seat.isBooked) {
//         return res.status(409).json({ message: `Seat ${s} already booked` });
//       }

//       if (
//         seat.lockedBy !== userId ||
//         (seat.lockExpiry && seat.lockExpiry < now)
//       ) {
//         return res.status(409).json({ message: `Seat ${s} not locked or expired` });
//       }
//     }

//     const total = calculatePrice(seats);

//     show.seats.forEach(seat => {
//       if (seats.includes(seat.seatNumber)) {
//         seat.isBooked = true;
//         seat.lockedBy = null;
//         seat.lockExpiry = null;
//       }
//     });

//     await show.save();

//     const booking = await Booking.create({
//       showId,
//       movieId: show.movieId,
//       userId,
//       seats,
//       totalPrice: total
//     });

//     res.json(booking);

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // Booking History
// export const getBookings = async (req, res) => {
//   try {
//     const bookings = await Booking.find({ userId: req.params.userId });
//     res.json(bookings);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



import Show from "../Model/show.js";
import Booking from "../Model/booking.js";
import Movie from "../Model/movie.js"; // 👈 ADD THIS


// 🔒 LOCK SEATS
export const lockSeats = async (req, res) => {
  try {
    const { showId, seats, userId } = req.body;

    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: "Show not found" });

    // check seats
    for (let seat of show.seats) {
      if (seats.includes(seat.seatNumber)) {
        if (seat.isBooked) {
          return res.status(400).json({ message: "Seat already booked" });
        }

        if (seat.lockedBy && seat.lockedBy !== userId) {
          return res.status(400).json({ message: "Seat already locked by another user" });
        }
      }
    }

    // lock seats
    show.seats.forEach((seat) => {
      if (seats.includes(seat.seatNumber)) {
        seat.lockedBy = userId;
        seat.lockExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min
      }
    });

    await show.save();

    res.json({ message: "Seats locked successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🎟️ BOOK SEATS
export const bookSeats = async (req, res) => {
  try {
    const { showId, seats, userId } = req.body;

    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: "Show not found" });

    const movie = await Movie.findById(show.movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    // validate lock
    for (let seat of show.seats) {
      if (seats.includes(seat.seatNumber)) {
        if (seat.lockedBy !== userId) {
          return res.status(400).json({ message: "Seat not locked by you" });
        }
      }
    }

    // book seats
    show.seats.forEach((seat) => {
      if (seats.includes(seat.seatNumber)) {
        seat.isBooked = true;
        seat.lockedBy = null;
        seat.lockExpiry = null;
      }
    });

    await show.save();

    const total = seats.length * 200;

    const booking = await Booking.create({
      showId,
      movieId: show.movieId,
      movieTitle: movie.title, // 🔥 important
      userId,
      seats,
      totalPrice: total,
    });

    res.json(booking);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📜 GET USER BOOKINGS
export const getBookings = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });

    res.json(bookings);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};