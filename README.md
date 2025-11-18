# CrickAuthority Backend - Minimal Template

This is a minimal Node.js + Express starter backend for the CrickAuthority project.
It includes a simple `/api/matches` route with in-memory dummy data so you can test the API quickly.

## Quick start

1. Install Node.js (v16+ recommended) and npm.
2. Extract or clone this project.
3. Copy `.env.example` to `.env` and edit if needed.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the server:
   ```bash
   npm run dev   # for development with nodemon
   # or
   npm start
   ```
6. Open `http://localhost:5000/` and `http://localhost:5000/api/matches`

## Routes
- `GET /` - health check
- `GET /api/matches` - list matches
- `GET /api/matches/:id` - get a match
- `POST /api/matches` - create a match (json: teamA, teamB, date)
- `PUT /api/matches/:id` - update match (scoreA, scoreB, date)
- `DELETE /api/matches/:id` - delete match

## Next steps (suggested)
- Replace in-memory data with a real database (MongoDB/Postgres)
- Add authentication
- Add validation and tests
