
const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  description: String,
  city: String,
  rating: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);
