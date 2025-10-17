
// Simple seed script to add an admin user and a demo hotel + room
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');
const Hotel = require('./models/Hotel');
const Room = require('./models/Room');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/hotel_db';

async function seed() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected');

  await User.deleteMany({});
  await Hotel.deleteMany({});
  await Room.deleteMany({});

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('admin123', salt);
  const admin = new User({ name: 'Admin', email: 'admin@example.com', password: hash, isAdmin: true });
  await admin.save();

  const hotel = new Hotel({ name: 'Demo Hotel', address: '123 Demo St', city: 'Demo City', description: 'A demo hotel' });
  await hotel.save();

  const room = new Room({ hotel: hotel._id, roomNumber: '101', type: 'double', price: 100, amenities: ['AC','WiFi'] });
  await room.save();

  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
