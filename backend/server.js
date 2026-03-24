const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/matches', require('./routes/matchRoutes'));
app.use('/api/predictions', require('./routes/predictionRoutes'));
app.use('/api/groups', require('./routes/groupRoutes'));

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'API is running' });
});

const startReminderService = require('./services/reminderService');

// Start cron jobs
startReminderService();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
