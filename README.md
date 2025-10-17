
# Hotel Management System (Node.js + Express + MongoDB)

## Features
- User authentication (register / login) with JWT
- Hotels, Rooms, Bookings models and routes
- Simple role-based flag for admin (set in DB)
- Basic validation and auth middleware

## Install
1. Copy `.env.example` to `.env` and fill values.
2. `npm install`
3. `npm run seed` (optional) to insert demo data
4. `npm run dev` to start in dev mode (requires nodemon) or `npm start`

## API endpoints (summary)
- POST /api/auth/register
- POST /api/auth/login
- GET /api/hotels
- POST /api/hotels (admin)
- GET /api/hotels/:id
- GET /api/rooms/:hotelId
- POST /api/rooms/:hotelId (admin)
- POST /api/bookings (authenticated)
- GET /api/bookings (authenticated)

# My-node
