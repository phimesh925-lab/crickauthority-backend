const express = require('express');
const router = express.Router();

// In-memory dummy data (replace with DB later)
let matches = [
  { id: 1, teamA: 'India', teamB: 'Australia', date: '2025-11-20', scoreA: null, scoreB: null },
  { id: 2, teamA: 'England', teamB: 'Pakistan', date: '2025-11-21', scoreA: null, scoreB: null }
];

// GET /api/matches
router.get('/', (req, res) => {
  res.json(matches);
});

// GET /api/matches/:id
router.get('/:id', (req, res) => {
  const m = matches.find(x => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({error: 'Match not found'});
  res.json(m);
});

// POST /api/matches
router.post('/', (req, res) => {
  const { teamA, teamB, date } = req.body;
  if (!teamA || !teamB || !date) return res.status(400).json({error: 'teamA, teamB and date required'});
  const id = matches.length ? matches[matches.length-1].id + 1 : 1;
  const newMatch = { id, teamA, teamB, date, scoreA: null, scoreB: null };
  matches.push(newMatch);
  res.status(201).json(newMatch);
});

// PUT /api/matches/:id - update scores
router.put('/:id', (req, res) => {
  const m = matches.find(x => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({error: 'Match not found'});
  const { scoreA, scoreB, date } = req.body;
  if (scoreA !== undefined) m.scoreA = scoreA;
  if (scoreB !== undefined) m.scoreB = scoreB;
  if (date) m.date = date;
  res.json(m);
});

// DELETE /api/matches/:id
router.delete('/:id', (req, res) => {
  const idx = matches.findIndex(x => x.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({error: 'Match not found'});
  const removed = matches.splice(idx,1);
  res.json(removed[0]);
});

module.exports = router;
