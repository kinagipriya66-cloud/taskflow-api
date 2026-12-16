
/* =================================
   TaskFlow API - Task Controller
================================= */

// Temporary in-memory task storage
let tasks = [];

// GET all tasks
export const getAllTasks = (req, res) => {
    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
};

// GET single task by ID
export const getTaskById = (req, res) => {
    const task = tasks.find(
        task => task.id === req.params.id
    );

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
};

// CREATE new task
export const createTask = (req, res) => {
    const { text, completed = false } = req.body;

    const newTask = {
        id: Date.now().toString(),
        text: text.trim(),
        completed,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: newTask
    });
};

// UPDATE existing task
export const updateTask = (req, res) => {
    const task = tasks.find(
        task => task.id === req.params.id
    );

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Task not found'
        });
    }

    const { text, completed } = req.body;

    if (text !== undefined) {
        task.text = text.trim();
    }

    if (completed !== undefined) {
        task.completed = completed;
    }

    res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: task
    });
};

// DELETE task
export const deleteTask = (req, res) => {
    const taskIndex = tasks.findIndex(
        task => task.id === req.params.id
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Task not found'
        });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
    });
};
