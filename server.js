
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { rateLimit } from 'express-rate-limit';

import taskRouter from './src/routes/taskRoutes.js';
import {
    notFound,
    errorHandler
} from './src/middleware/security.js';

import connectDB from './src/db/connect.js';

const app = express();
const PORT = process.env.PORT || 5000;

// API Rate Limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
});

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors());

// Request logging
app.use(morgan('dev'));

// Apply rate limiting to API routes
app.use('/api/', apiLimiter);

// Parse JSON request bodies
app.use(express.json());

// API welcome route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to TaskFlow API',
        status: 'API is running successfully'
    });
});

// API and Database Health Check
app.get('/api/health', (req, res) => {
    const dbStatus = mongoose.connection.readyState;

    res.status(dbStatus === 1 ? 200 : 503).json({
        success: dbStatus === 1,
        message: 'TaskFlow API Health Check',
        database: dbStatus === 1 ? 'Connected' : 'Disconnected'
    });
});

// Versioned task routes
app.use('/api/v1/tasks', taskRouter);

// Handle unknown routes
app.use(notFound);

// Central error handling
app.use(errorHandler);

// Start server after connecting to MongoDB
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`TaskFlow API running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
