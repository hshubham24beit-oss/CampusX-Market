import mongoose from "mongoose";

// Reuse the connection across requests. Serverless functions can be frozen
// and reused, so we cache the pending connection promise instead of
// reconnecting (and never call process.exit, which would kill the function).
let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing from the environment variables.");
    }

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(process.env.MONGODB_URI, {
                serverSelectionTimeoutMS: 10000,
            })
            .then((conn) => {
                console.log(`MongoDB Connected: ${conn.connection.host}`);
                return conn;
            })
            .catch((error) => {
                // Allow a later request to retry the connection.
                connectionPromise = null;
                throw error;
            });
    }

    const conn = await connectionPromise;
    return conn.connection;
};

export default connectDB;
