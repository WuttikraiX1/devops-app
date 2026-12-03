const express = require('express');

const app = express();

const items = [
  { id: 1, name: 'Linux basics' },
  { id: 2, name: 'Git basics' },
  { id: 3, name: 'GitHub teamwork' },
];

app.get('/', (req, res) => {
  res.json({ message: 'Hello from devops-app' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/items', (req, res) => {
  res.json(items);
});

module.exports = app;
