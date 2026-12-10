/*
 * Name: Yasmin Castro
 * Date: 12/08/2026
 * CSC 372-01
 *
 * Initializes the Express server for BookShelf
 */

import express from 'express';
import bookRoutes from './routes/book-routes.js';
import searchRoutes from './routes/search-routes.js';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import passport from './passport-config.js';
import pool from './db.js';
import authRoutes from './routes/auth-routes.js';


let app = express();
let port = process.env.PORT || 3000;

let PgSession = connectPgSimple(session);

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(session({
  store: new PgSession({
    pool: pool,
    createTableIfMissing: true
  }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  }
}));

app.use(passport.initialize());
app.use(passport.session());

app.use(express.json());
app.use(express.static('public'));
app.use('/api/books', bookRoutes);
app.use('/api/search', searchRoutes);
app.use('/auth', authRoutes);

/**
 * Sends a welcome message to the client !
 * @param {Object} req - The request obj.
 * @param {Object} res - The response obj.
 */
function welcome(req, res) {
  res.json({ message: 'Welcome to BookShelf!' });
}

app.get('/api', welcome);

/** Displays a message when the server STARTS. */
function serverStarted() {
  console.log(`Server running on port ${port}`);
}

app.listen(port, serverStarted);