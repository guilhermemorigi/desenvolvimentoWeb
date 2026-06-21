const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/participants/event/:eventId
router.get('/event/:eventId', (req, res) => {
  const participants = db
    .prepare('SELECT * FROM participants WHERE eventId = ? ORDER BY registeredAt DESC')
    .all(req.params.eventId);
  res.json(participants);
});

// POST /api/participants
router.post('/', (req, res) => {
  const { eventId, name, email, phone } = req.body;

  if (!eventId || !name || !email) {
    return res.status(400).json({ message: 'Campos obrigatórios faltando' });
  }

  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(eventId);
  if (!event) return res.status(404).json({ message: 'Evento não encontrado' });

  if (event.registeredCount >= event.capacity) {
    return res.status(400).json({ message: 'Evento sem vagas disponíveis' });
  }

  const existing = db
    .prepare('SELECT id FROM participants WHERE eventId = ? AND email = ?')
    .get(eventId, email);
  if (existing) {
    return res.status(409).json({ message: 'Email já cadastrado neste evento' });
  }

  const registeredAt = new Date().toISOString().split('T')[0];

  const result = db.prepare(`
    INSERT INTO participants (eventId, name, email, phone, registeredAt, status)
    VALUES (?, ?, ?, ?, ?, 'confirmed')
  `).run(eventId, name, email, phone || '', registeredAt);

  db.prepare('UPDATE events SET registeredCount = registeredCount + 1 WHERE id = ?').run(eventId);

  const participant = db.prepare('SELECT * FROM participants WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(participant);
});

// PUT /api/participants/:id/status
router.put('/:id/status', (req, res) => {
  const { status } = req.body;
  const allowed = ['confirmed', 'pending', 'cancelled'];

  if (!status || !allowed.includes(status)) {
    return res.status(400).json({ message: 'Status inválido' });
  }

  const participant = db.prepare('SELECT * FROM participants WHERE id = ?').get(req.params.id);
  if (!participant) return res.status(404).json({ message: 'Participante não encontrado' });

  db.prepare('UPDATE participants SET status = ? WHERE id = ?').run(status, req.params.id);

  const updated = db.prepare('SELECT * FROM participants WHERE id = ?').get(req.params.id);
  res.json(updated);
});

// DELETE /api/participants/:id
router.delete('/:id', (req, res) => {
  const participant = db.prepare('SELECT * FROM participants WHERE id = ?').get(req.params.id);
  if (!participant) return res.status(404).json({ message: 'Participante não encontrado' });

  db.prepare('DELETE FROM participants WHERE id = ?').run(req.params.id);
  db.prepare('UPDATE events SET registeredCount = MAX(0, registeredCount - 1) WHERE id = ?').run(participant.eventId);

  res.status(204).send();
});

module.exports = router;
