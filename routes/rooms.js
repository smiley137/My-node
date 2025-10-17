
const express = require('express');
const Room = require('../models/Room');
const Hotel = require('../models/Hotel');
const { auth, admin } = require('../middleware/auth');
const router = express.Router();

// List rooms for a hotel
router.get('/:hotelId', async (req, res) => {
  try {
    const rooms = await Room.find({ hotel: req.params.hotelId });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add room to hotel (admin)
router.post('/:hotelId', auth, admin, async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.hotelId);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
    const data = { ...req.body, hotel: hotel._id };
    const room = new Room(data);
    await room.save();
    res.status(201).json(room);
  } catch (err) {
    res.status(400).json({ message: 'Bad request', error: err.message });
  }
});

module.exports = router;
