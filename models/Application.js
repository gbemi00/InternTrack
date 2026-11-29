const mongoose = require("mongoose");

// Define the information stored for each internship
const applicationSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true,
        trim: true
    },
    position: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        trim: true
    },
    dateApplied: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["Applied", "Interview", "Accepted", "Rejected"],
        default: "Applied"
    },
    notes: {
        type: String,
        trim: true
    }
}, { timestamps: true });

// Export the model for CRUD operations
module.exports = mongoose.model("Application", applicationSchema);