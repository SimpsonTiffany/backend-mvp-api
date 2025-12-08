const express = require('express');
const { Project } = require('../models');
const router = express.Router();

// GET all projects
router.get('/', async (req, res) => {
    const projects = await Project.findAll();
    res.json(projects);
});

// POST create project
router.post('/', async (req, res) => {
    try {
        const project = await Project.create(req.body);
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
