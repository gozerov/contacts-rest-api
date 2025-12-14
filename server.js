'use strict';

const express = require('express');
const connectMongo = require('./src/db/mongo');
const contactRoutes = require('./src/routes/contact.routes');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/v1/contact', contactRoutes);

const PORT = process.env.PORT || 8080;

async function start() {
  await connectMongo();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
