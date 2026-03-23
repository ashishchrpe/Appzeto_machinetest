import express from "express";
import {
  lockSeats,
  bookSeats,
  getBookings
} from "../Controllers/booking.controller.js";

const router = express.Router();

router.post("/seats/lock", lockSeats);
router.post("/book", bookSeats);
router.get("/bookings/:userId", getBookings);

export default router;