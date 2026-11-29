var express = require('express');
var router = express.Router();
var Application = require('../models/Application');

// READ: Display all internship applications
router.get('/', async function(req, res, next) {
    try {
        const applications = await Application.find();

        res.render('applications', {
            title: 'My Applications - InternTrack',
            applications: applications
        });
    } catch (error) {
        next(error);
    }
});

// Display the add application form
router.get('/add', function(req, res) {
    res.render('add', {
        title: 'Add Application - InternTrack'
    });
});

// CREATE: Save a new internship application
router.post('/add', async function(req, res, next) {
    try {
        await Application.create(req.body);
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

// Display the edit application form
router.get('/edit/:id', async function(req, res, next) {
    try {
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).send('Application not found');
        }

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
        await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );

        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

// DELETE: Remove an internship application
router.post('/delete/:id', async function(req, res, next) {
    try {
        await Application.findByIdAndDelete(req.params.id);
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

module.exports = router;