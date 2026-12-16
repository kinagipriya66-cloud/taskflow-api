
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import taskRouter from './src/routes/taskRoutes.js';
import {
    notFound,
    errorHandler
} from './src/middleware/security.js';

const app = express();
const PORT = process.env.PORT || 5000;

// API Rate Limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100, // Maximum 100 requests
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

// API health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'TaskFlow API is healthy'
    });
});

// Versioned task routes
app.use('/api/v1/tasks', taskRouter);

// Handle unknown routes
app.use(notFound);

// Central error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`TaskFlow API running at http://localhost:${PORT}`);
});
