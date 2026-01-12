const router = require("express").Router();
const Booking = require("../models/booking.model");
const Event = require("../models/event.model");

// Create booking
router.post("/", async (req, res) => {
  const { eventId, seats, userName } = req.body;

  const event = await Event.findById(eventId);

  // Check seat availability
  const alreadyBooked = seats.some(seat =>
    event.bookedSeats.includes(seat)
  );

  if (alreadyBooked) {
    return res.status(400).json({ message: "Seat already booked" });
  }

  // Update booked seats
  event.bookedSeats.push(...seats);
  await event.save();

  const booking = await Booking.create({
    eventId,
    userName,
    seats,
    totalPrice: seats.length * event.price
  });

  res.status(201).json(booking);
});

// Get all bookings
router.get("/", async (req, res) => {
  const bookings = await Booking.find().populate("eventId");
  res.json(bookings);
});

module.exports = router;
