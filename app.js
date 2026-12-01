
// Load environment variables
require('dotenv').config();

// Connect to MongoDB
const connectDB = require('./config/database');
connectDB();

// Import required packages
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');
const passport = require('./config/passport');

// Import application routes
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const applicationsRouter = require('./routes/applications');
const authRouter = require('./routes/auth');

// Initialize Express
const app = express();

// Configure EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Configure middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Support secure cookies on Render
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

// Store login sessions in MongoDB
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    clientPromise: mongoose.connection.asPromise()
      .then(connection => connection.getClient())
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// Initialize Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// Make login information available to EJS pages
app.use(function(req, res, next) {
  res.locals.user = req.user || null;
  res.locals.isAuthenticated = req.isAuthenticated();
  next();
});

// Register application routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/applications', applicationsRouter);
app.use('/auth', authRouter);

// Handle missing pages
app.use(function(req, res, next) {
  next(createError(404));
});

// Handle application errors
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error =
    req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
