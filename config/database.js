// Import Mongoose to communicate with MongoDB
const mongoose = require("mongoose");

// Load environment variables from the .env file
require("dotenv").config();

// Establish a connection to the InternTrack database
async function connectDB() {
    try {
        // Connect using the database URI stored in .env
        await mongoose.connect(process.env.MONGODB_URI);

        // Confirm that the database connection is successful
        console.log("InternTrack database connected successfully");

    } catch (error) {
        // Display an error if the database connection fails
        console.error("Database connection failed:", error.message);

        // Stop the application if the database cannot connect
        process.exit(1);
    }
}

// Export the connection function for use in app.js
module.exports = connectDB;