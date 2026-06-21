const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/events
router.get('/', (req, res) => {
  const { category, status, search } = req.query;
  let query = 'SELECT * FROM events WHERE 1=1';
  const params = [];

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ? OR location LIKE ? OR organizer LIKE ?)';
    const term = `%${search}%`;
    params.push(term, term, term, term);
  }

  query += ' ORDER BY date ASC';

  const events = db.prepare(query).all(...params);
  res.json(events);
});

// GET /api/events/:id
router.get('/:id', (req, res) => {
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  if (!event) return res.status(404).json({ message: 'Evento não encontrado' });
  res.json(event);
});

// POST /api/events
router.post('/', (req, res) => {
  const { title, description, date, time, location, address, category, capacity, organizer, status, price } = req.body;

  if (!title || !date || !time || !location || !category || !capacity || !organizer) {
    return res.status(400).json({ message: 'Campos obrigatórios faltando' });
  }

  const createdAt = new Date().toISOString().split('T')[0];

  const result = db.prepare(`
    INSERT INTO events (title, description, date, time, location, address, category, capacity, registeredCount, organizer, status, price, createdAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)
  `).run(title, description || '', date, time, location, address || '', category, capacity, organizer, status || 'upcoming', price || 0, createdAt);

  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(event);
});

// PUT /api/events/:id
router.put('/:id', (req, res) => {
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  if (!event) return res.status(404).json({ message: 'Evento não encontrado' });

  const { title, description, date, time, location, address, category, capacity, organizer, status, price } = req.body;

  db.prepare(`
    UPDATE events
    SET title = ?, description = ?, date = ?, time = ?, location = ?, address = ?,
        category = ?, capacity = ?, organizer = ?, status = ?, price = ?
    WHERE id = ?
  `).run(
    title ?? event.title,
    description ?? event.description,
    date ?? event.date,
    time ?? event.time,
    location ?? event.location,
    address ?? event.address,
    category ?? event.category,
    capacity ?? event.capacity,
    organizer ?? event.organizer,
    status ?? event.status,
    price ?? event.price,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  res.json(updated);
});

// DELETE /api/events/:id
router.delete('/:id', (req, res) => {
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  if (!event) return res.status(404).json({ message: 'Evento não encontrado' });

  db.prepare('DELETE FROM events WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

module.exports = router;
