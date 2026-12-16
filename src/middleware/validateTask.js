/* =================================
   TaskFlow API - Task Validation
================================= */

import { z } from 'zod';

// Task validation schema
const taskSchema = z.object({
    text: z.string().min(3).max(255),
    completed: z.boolean().optional()
});

// Validate task request
export const validateTask = (req, res, next) => {
    const result = taskSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: result.error.issues.map(issue => issue.message)
        });
    }

    req.body = result.data;
    next();
};