import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/database.js";



const PORT = process.env.PORT || 5000;


// Connect Database, then start listening
connectDB()
    .then(() => {
        app.listen(PORT, () => {

            console.log(
                `🚀 Server running on http://localhost:${PORT}`
            );

        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
        console.error(
            "Check that MONGODB_URI in server/.env is a valid, running cluster URI."
        );
        process.exit(1);
    });
