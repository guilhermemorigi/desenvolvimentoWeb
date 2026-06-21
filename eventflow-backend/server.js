const express = require('express');
const cors = require('cors');

const eventsRouter = require('./routes/events');
const participantsRouter = require('./routes/participants');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

app.use('/api/events', eventsRouter);
app.use('/api/participants', participantsRouter);

app.listen(PORT, () => {
  console.log(`EventFlow API rodando em http://localhost:${PORT}`);
});
