const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use('/api/tasks', taskRoutes);

app.get('/', function (req, res) {
  res.json({ message: 'Task Manager API is running' });
});

app.use(function (req, res) {
  res.status(404).json({ error: 'Route not found' });
});

app.use(function (err, req, res, next) {
  console.error('Server error:', err.message);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

app.listen(PORT, function () {
  console.log('Server is running on http://localhost:' + PORT);
});
