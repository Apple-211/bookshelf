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


let app = express();
let port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));
app.use('/api/books', bookRoutes);
app.use('/api/search', searchRoutes);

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