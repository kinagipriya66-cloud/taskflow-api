
import mongoose from 'mongoose';

// Monitor MongoDB connection events
mongoose.connection.on('connected', () => {
    console.log('MongoDB Connected Successfully');
});

mongoose.connection.on('disconnected', () => {
    console.log('MongoDB Disconnected');
});

mongoose.connection.on('error', (error) => {
    console.error('MongoDB Error:', error.message);
});

// Connect to MongoDB
const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is not configured');
        }

        const conn = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                maxPoolSize: 10,
                minPoolSize: 2,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000
            }
        );

        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log('MongoDB Connection Pool Configured');

        return conn;

    } catch (error) {
        console.error(
            `MongoDB Connection Error: ${error.message}`
        );

        throw error;
    }
};

export default connectDB;
