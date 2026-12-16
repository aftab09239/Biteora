
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Biteora API!'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Biteora Backend is running'
  });
});

// Authentication APIs
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Biteora Server running on port ${PORT}`);
  });
};

startServer();
