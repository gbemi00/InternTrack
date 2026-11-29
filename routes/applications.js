// Import Express and create a router for internship applications
var express = require('express');
var router = express.Router();

// Import the Application model to interact with MongoDB
var Application = require('../models/Application');

// READ: Retrieve and display all internship applications
router.get('/', async function(req, res, next) {
    try {
        // Retrieve all application records from MongoDB
        const applications = await Application.find();

        // Pass the records to the EJS applications page
        res.render('applications', {
            title: 'My Applications - InternTrack',
            applications: applications
        });
    } catch (error) {
        next(error);
    }
});

// Display the form for adding a new internship application
router.get('/add', function(req, res) {
    res.render('add', {
        title: 'Add Application - InternTrack'
    });
});

// CREATE: Save a new internship application
router.post('/add', async function(req, res, next) {
    try {
        // Store the submitted form information in MongoDB
        await Application.create(req.body);

        // Return the user to the applications page
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

// Display the edit form with existing application details
router.get('/edit/:id', async function(req, res, next) {
    try {
        // Find the selected application using its unique ID
        const application = await Application.findById(req.params.id);

        // Return a 404 response if the application does not exist
        if (!application) {
            return res.status(404).send('Application not found');
        }

        // Pass the existing information to the edit form
        res.render('edit', {
            title: 'Edit Application - InternTrack',
            application: application
        });
    } catch (error) {
        next(error);
    }
});

// UPDATE: Save changes to an existing application
router.post('/edit/:id', async function(req, res, next) {
    try {
        // Update the selected record and apply schema validation
        await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );

        // Return to the updated applications list
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

// DELETE: Remove an internship application
router.post('/delete/:id', async function(req, res, next) {
    try {
        // Delete the selected record using its unique ID
        await Application.findByIdAndDelete(req.params.id);

        // Return to the remaining applications
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

// Export the router so it can be registered in app.js
module.exports = router;