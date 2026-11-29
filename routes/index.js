// Import Express and create a router for the homepage
var express = require('express');
var router = express.Router();

// Display the InternTrack homepage
router.get('/', function(req, res, next) {
    res.render('index', {
        title: 'InternTrack'
    });
});

// Export the router for use in app.js
module.exports = router;