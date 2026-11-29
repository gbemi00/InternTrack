// Import Mongoose to define the database model
const mongoose = require("mongoose");

// Define the structure of an internship application
const applicationSchema = new mongoose.Schema({

    // Name of the company
    company: {
        type: String,
        required: true,
        trim: true
    },

    // Internship or job position
    position: {
        type: String,
        required: true,
        trim: true
    },

    // Location of the internship
    location: {
        type: String,
        trim: true
    },

    // Date the application was submitted
    dateApplied: {
        type: Date,
        required: true
    },

    // Track the current application status
    status: {
        type: String,
        enum: ["Applied", "Interview", "Accepted", "Rejected"],
        default: "Applied"
    },

    // Additional information about the application
    notes: {
        type: String,
        trim: true
    }

// Automatically record creation and update dates
}, { timestamps: true });

// Export the model for CRUD operations
module.exports = mongoose.model("Application", applicationSchema);