const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>👋 Welcome to VelyaAI Backend Server</h1>
    <p>This is the backend service powering the VelyaAI platform.</p>
  `);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
