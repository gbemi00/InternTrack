
const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

// Check whether the user is logged in
function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    res.redirect('/auth/login');
}

// READ: Everyone can view applications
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

// Display the add form to authenticated users only
router.get('/add', requireAuth, function(req, res) {
    res.render('add', {
        title: 'Add Application - InternTrack'
    });
});

// CREATE: Authenticated users only
router.post('/add', requireAuth, async function(req, res, next) {
    try {
        await Application.create(req.body);
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

// Display the edit form to authenticated users only
router.get('/edit/:id', requireAuth, async function(req, res, next) {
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

// UPDATE: Authenticated users only
router.post('/edit/:id', requireAuth, async function(req, res, next) {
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

// DELETE: Authenticated users only
router.post('/delete/:id', requireAuth, async function(req, res, next) {
    try {
        await Application.findByIdAndDelete(req.params.id);
        res.redirect('/applications');
    } catch (error) {
        next(error);
    }
});

module.exports = router;
