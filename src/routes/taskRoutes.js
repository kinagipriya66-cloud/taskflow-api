
/* =================================
   TaskFlow API - Task Routes
================================= */

import express from 'express';
import { validateTask } from '../middleware/validateTask.js'; 
import {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} from '../controllers/taskController.js';

const router = express.Router();

// GET all tasks
router.get('/', getAllTasks);

// GET single task
router.get('/:id', getTaskById);

// CREATE task with validation
router.post('/', validateTask, createTask);

// UPDATE task with validation
router.put('/:id', validateTask, updateTask);

// DELETE task
router.delete('/:id', deleteTask);

export default router;
