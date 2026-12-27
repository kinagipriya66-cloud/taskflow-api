
import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
    {
        text: {
            type: String,
            required: [true, 'Task text is required'],
            trim: true,
            minlength: [3, 'Task text must be at least 3 characters'],
            maxlength: [255, 'Task text cannot exceed 255 characters']
        },

        completed: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

// Text index for searching tasks
taskSchema.index({ text: 'text' });

const Task = mongoose.model('Task', taskSchema);

export default Task;
