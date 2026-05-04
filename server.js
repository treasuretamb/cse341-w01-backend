const express = require('express');
const cors = require('cors');
const professionalRouter = require('./routes/professional');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/professional', professionalRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
