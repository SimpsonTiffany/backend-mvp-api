const express = require('express');
const { Task } = require('../models');
const router = express.Router();

// GET all tasks
router.get('/', async (req, res) => {
    const tasks = await Task.findAll();
    res.json(tasks);
});

// POST create task
router.post('/', async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
