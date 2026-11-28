const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const { tokenRequired, requireRole } = require('../middleware/auth');

// All /movies routes require a valid token
router.use(tokenRequired);

// READ all
router.get('/', async (_req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });
  res.json(movies);
});

// READ one
router.get('/:id', async (req, res) => {
  const m = await Movie.findById(req.params.id);
  if (!m) return res.status(404).json({ error: 'Not found' });
  res.json(m);
});

// CREATE (admin only)
router.post('/', requireRole('admin'), async (req, res) => {
  const m = await Movie.create(req.body);
  res.status(201).json(m);
});

// UPDATE (admin only)
router.put('/:id', requireRole('admin'), async (req, res) => {
  const m = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!m) return res.status(404).json({ error: 'Not found' });
  res.json(m);
});

// DELETE (admin only)
router.delete('/:id', requireRole('admin'), async (req, res) => {
  const m = await Movie.findByIdAndDelete(req.params.id);
  if (!m) return res.status(404).json({ error: 'Not found' });
  res.json({ deleted: true, id: m._id });
});

module.exports = router;
