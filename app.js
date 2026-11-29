// Load environment variables from the .env file
require("dotenv").config();

// Connect the application to MongoDB
const connectDB = require("./config/database");
connectDB();

// Import required packages
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Import application routes
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var applicationsRouter = require('./routes/applications');

// Initialize the Express application
var app = express();

// Configure EJS to render dynamic web pages
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Configure middleware to process incoming requests
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Serve static files such as CSS and images
app.use(express.static(path.join(__dirname, 'public')));

// Register routes for different application pages
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/applications', applicationsRouter);

// Handle requests to pages that do not exist
app.use(function(req, res, next) {
  next(createError(404));
});

// Handle application errors
app.use(function(err, req, res, next) {

  // Display detailed errors only in development mode
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Display the appropriate error page
  res.status(err.status || 500);
  res.render('error');
});

// Export the Express application
module.exports = app;