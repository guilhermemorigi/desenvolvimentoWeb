require('dotenv').config();
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// GET - listar todos
app.get('/api/events', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM events ORDER BY date ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - buscar por ID
app.get('/api/events/:id', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM events WHERE id = $1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ message: 'Evento não encontrado' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - criar
app.post('/api/events', async (req, res) => {
  try {
    const { title, description, date, location, category, capacity, price, status } = req.body;
    if (!title || !date || !location) {
      return res.status(400).json({ message: 'Título, data e local são obrigatórios.' });
    }
    const result = await db.query(
      `INSERT INTO events (title, description, date, location, category, capacity, price, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [title, description || '', date, location, category || 'outros', capacity || 0, price || 0, status || 'upcoming']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT - editar
app.put('/api/events/:id', async (req, res) => {
  try {
    const { title, description, date, location, category, capacity, price, status } = req.body;
    const result = await db.query(
      `UPDATE events
       SET title=$1, description=$2, date=$3, location=$4, category=$5, capacity=$6, price=$7, status=$8
       WHERE id=$9 RETURNING *`,
      [title, description, date, location, category, capacity, price, status, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ message: 'Evento não encontrado' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE - excluir
app.delete('/api/events/:id', async (req, res) => {
  try {
    const result = await db.query('DELETE FROM events WHERE id = $1 RETURNING id', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ message: 'Evento não encontrado' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`CRUD Eventos rodando em http://localhost:${PORT}`);
});
