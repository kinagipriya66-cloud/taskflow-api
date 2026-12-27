
import mongoose from 'mongoose';
import Task from '../models/Task.js';

// GET all tasks with pagination and search
export const getAllTasks = async (req, res) => {
    try {
        console.log("MongoDB GET controller is running");
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
        const skip = (page - 1) * limit;

        const filter = {};

        if (req.query.search?.trim()) {
            filter.$text = {
                $search: req.query.search.trim()
            };
        }

        const [tasks, total] = await Promise.all([
            Task.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            Task.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            count: tasks.length,
            total,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                limit
            },
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve tasks',
            error: error.message
        });
    }
};


// GET single task by ID
export const getTaskById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve task',
            error: error.message
        });
    }
};


// CREATE new task
export const createTask = async (req, res) => {
    try {
        const { text, completed = false } = req.body;

        const newTask = await Task.create({
            text,
            completed
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: newTask
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to create task',
            error: error.message
        });
    }
};


// UPDATE existing task
export const updateTask = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID'
            });
        }

        const { text, completed } = req.body;

        const updateData = {};

        if (text !== undefined) updateData.text = text;
        if (completed !== undefined) updateData.completed = completed;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to update task',
            error: error.message
        });
    }
};


// DELETE task
export const deleteTask = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete task',
            error: error.message
        });
    }
};
