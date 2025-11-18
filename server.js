require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Simple health check
app.get('/', (req, res) => {
  res.json({status: 'CrickAuthority backend running', env: process.env.NODE_ENV || 'development'});
});

// Routes
const matchesRouter = require('./routes/matches');
app.use('/api/matches', matchesRouter);

// 404
app.use((req, res) => {
  res.status(404).json({error: 'Not found'});
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
