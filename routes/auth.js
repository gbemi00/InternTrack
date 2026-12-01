
const express = require('express');
const passport = require('../config/passport');
const router = express.Router();

// Display the login page
router.get('/login', function(req, res) {
  res.render('login', { title: 'Login' });
});

// Start Google authentication
router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

// Handle Google authentication response
router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/auth/login'
  }),
  function(req, res) {
    res.redirect('/applications');
  }
);

// Start GitHub authentication
router.get('/github', passport.authenticate('github'));

// Handle GitHub authentication response
router.get('/github/callback',
  passport.authenticate('github', {
    failureRedirect: '/auth/login'
  }),
  function(req, res) {
    res.redirect('/applications');
  }
);

// Log the user out
router.post('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) return next(err);

    req.session.destroy(function(err) {
      if (err) return next(err);
      res.clearCookie('connect.sid');
      res.redirect('/');
    });
  });
});

module.exports = router;
