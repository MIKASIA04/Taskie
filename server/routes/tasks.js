import express from 'express';
import Task from '../models/Task.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// 🔥 GET TASKS
router.get('/', auth, async (req, res) => {
  try {
    console.log("USER ID (GET):", req.user);

    const tasks = await Task.find({ userId: req.user });
    res.json(tasks);

  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// 🔥 ADD TASK
router.post('/', auth, async (req, res) => {
  try {
    console.log("USER ID (POST):", req.user);

    const { text } = req.body;

    const task = await Task.create({
      text,
      userId: req.user, // 🔥 THIS IS THE FIX
    });

    res.json(task);

  } catch (err) {
    console.log("TASK ERROR:", err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// 🔥 DELETE TASK
router.delete('/:id', auth, async (req, res) => {
  try {
    await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user,
    });

    res.json({ msg: 'Deleted' });

  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

export default router;