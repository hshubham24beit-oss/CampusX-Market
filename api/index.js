import app from "../server/src/app.js";
import connectDB from "../server/src/config/database.js";

// Vercel runs this file as a single serverless function.
// Every /api/* request is rewritten here (see vercel.json).
export default async function handler(req, res) {
    try {
        await connectDB();
    } catch (error) {
        console.error("Database connection failed:", error.message);
        return res.status(503).json({
            success: false,
            message: "Database is unavailable. Please try again shortly."
        });
    }

    return app(req, res);
}
