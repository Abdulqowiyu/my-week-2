const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

// Static files
app.use(express.static('public'));

// GET /
app.get('/api', (req, res) => {
  res.send('My Week 2 API!');
});

// POST /user
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: 'Name and email are required'
    });
  }

  res.json({
    message: `Hello, ${name}!`
  });
});

// GET /user/:id
app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  res.send(`User ${id} profile`);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});