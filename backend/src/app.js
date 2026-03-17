const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Basic Route for testing
app.get('/api/health', (req, res) => {
    res.status(200).json({ success: true, message: 'NagarSeva API is running smoothly.' });
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

// Error handling middleware
const errorMiddleware = require('./middleware/error');
app.use(errorMiddleware);

module.exports = app;
