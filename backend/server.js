const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;
const dataPath = path.join(__dirname, 'data.json');

app.get('/health', (_request, response) => response.json({ status: 'ok' }));

app.get('/api/members', (_request, response, next) => {
  fs.readFile(dataPath, 'utf8', (error, data) => {
    if (error) return next(error);
    try { return response.json(JSON.parse(data)); } catch (parseError) { return next(parseError); }
  });
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: 'Unable to load meetup members.' });
});

app.listen(port, () => console.log(`Meetup Forum API listening at http://localhost:${port}`));
