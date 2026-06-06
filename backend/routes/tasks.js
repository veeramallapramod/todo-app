const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks — get all tasks (optional ?filter=active|completed)
router.get('/', async (req, res) => {
  try {
    const { filter } = req.query;
    let query = {};

    if (filter === 'active') query.completed = false;
    else if (filter === 'completed') query.completed = true;

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/tasks — create a new task
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const task = new Task({ title: title.trim() });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /api/tasks/:id — update title and/or completed status
router.put('/:id', async (req, res) => {
  try {
    const { title, completed } = req.body;
    const update = {};

    if (title !== undefined) update.title = title.trim();
    if (completed !== undefined) update.completed = completed;

    const task = await Task.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/tasks/:id — delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/tasks — delete all completed tasks
router.delete('/', async (req, res) => {
  try {
    const result = await Task.deleteMany({ completed: true });
    res.json({ message: `${result.deletedCount} completed task(s) deleted` });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
