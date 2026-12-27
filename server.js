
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

// Security Middleware
app.use(helmet());

// CORS Middleware
app.use(cors());

// Request Logging
app.use(morgan('dev'));

// Apply Rate Limiting to API Routes
app.use('/api/', apiLimiter);

// Parse JSON Request Bodies
app.use(express.json());

// API Welcome Route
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

// Check Database Connection Before Task Requests
app.use('/api/v1/tasks', (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            success: false,
            message: 'Database is currently unavailable. Please try again later.'
        });
    }

    next();
});

// Versioned Task Routes
app.use('/api/v1/tasks', taskRouter);

// Handle Unknown Routes
app.use(notFound);

// Central Error Handling
app.use(errorHandler);

// Connect to MongoDB with Retry Handling
const connectDatabase = async () => {
    try {
        await connectDB();
    } catch (error) {
        console.error('Database connection failed.');
        console.log('Retrying MongoDB connection in 10 seconds...');

        setTimeout(connectDatabase, 10000);
    }
};

// Start Server
const startServer = () => {
    app.listen(PORT, () => {
        console.log(`TaskFlow API running at http://localhost:${PORT}`);

        connectDatabase();
    });
};

startServer();
