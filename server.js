// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const bookRoutes = require('./routes/books');

// Connect to MongoDB
connectDB();

const app = express();

// Body parsing middleware — allows the API to accept JSON in request bodies
app.use(bodyParser.json());
app.use(express.json());

// Custom request logger middleware (method, endpoint, date/time)
app.use(requestLogger);

// Root route — simple welcome/health-check message
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Online Bookstore Management API is running',
  });
});

// Mount book routes
app.use('/api/books', bookRoutes);

// 404 handler for undefined routes
app.use(notFound);

// Global error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;
