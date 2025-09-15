// backend/index.js

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

// Enable CORS (to allow frontend to access backend)
app.use(cors());

// API route
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello, DevOps!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

