const express = require('express');
const router = express.Router();
const validateTask = require('../middleware/validateTask');

// In-memory storage for tasks
let tasks = [];
let nextId = 1;

// GET /api/tasks - get all tasks
router.get('/', function (req, res) {
  res.json(tasks);
});

// POST /api/tasks - create a new task
router.post('/', validateTask, function (req, res) {
  const { title, description, priority } = req.body;

  const newTask = {
    id: nextId++,
    title: title,
    description: description || '',
    completed: false,
    createdAt: new Date(),
    priority: priority || 'medium'
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - update a task
router.put('/:id', validateTask, function (req, res) {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(function (t) { return t.id === taskId; });

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, description, priority, completed } = req.body;

  // Update only the fields that were provided
  tasks[taskIndex].title = title;
  tasks[taskIndex].description = description || tasks[taskIndex].description;
  tasks[taskIndex].priority = priority || tasks[taskIndex].priority;

  if (typeof completed === 'boolean') {
    tasks[taskIndex].completed = completed;
  }

  res.json(tasks[taskIndex]);
});

// DELETE /api/tasks/:id - delete a task
router.delete('/:id', function (req, res) {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(function (t) { return t.id === taskId; });

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const deleted = tasks.splice(taskIndex, 1);
  res.json(deleted[0]);
});

// PATCH /api/tasks/:id/toggle - toggle task completion
router.patch('/:id/toggle', function (req, res) {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(function (t) { return t.id === taskId; });

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = !task.completed;
  res.json(task);
});

module.exports = router;
