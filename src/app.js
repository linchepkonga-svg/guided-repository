const express = require('express');
const morgan = require('morgan');
const authCheck = require('./middleware/authCheck');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morgan('dev'));

function requestLogger(req, res, next) {
  console.log(`1. requestLogger: ${req.method} ${req.originalUrl}`);
  next();
}
app.use(requestLogger);

const users = [
  { id: '1', name: 'Achieng Otieno', email: 'achieng@example.ac.ke' },
  { id: '42', name: 'Brian Kamau', email: 'brian@example.ac.ke' }
];

app.get('/search', (req, res) => {
  console.log('2. Route handler: GET /search');
  const term = req.query.term || '';
  const results = users.filter(u =>
    u.name.toLowerCase().includes(term.toLowerCase())
  );
  res.json({ success: true, term, results });
});

app.get('/users/:id', (req, res) => {
  console.log('2. Route handler: GET /users/:id');
  const user = users.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  res.json({ success: true, data: user });
});

app.post('/example', authCheck, (req, res) => {
  console.log('4. Route handler: POST /example');
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email are required' });
  }

  const newUser = { id: String(users.length + 1), name, email };
  users.push(newUser);
  res.status(201).json({ success: true, data: newUser });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});