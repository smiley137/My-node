
const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Hotel = require('../models/Hotel');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Create booking (authenticated)
router.post('/', auth, async (req, res) => {
  try {
    const { hotelId, roomId, checkIn, checkOut } = req.body;
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    if (!room.available) return res.status(400).json({ message: 'Room not available' });

    const nights = (new Date(checkOut) - new Date(checkIn)) / (1000*60*60*24);
    if (nights <= 0) return res.status(400).json({ message: 'Invalid dates' });

    const totalPrice = nights * room.price;
    const booking = new Booking({
      user: req.user._id,
      hotel: hotelId,
      room: roomId,
      checkIn,
      checkOut,
      totalPrice
    });
    await booking.save();
    // mark room unavailable (simple)
    room.available = false;
    await room.save();

    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get bookings for current user
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('hotel room');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
