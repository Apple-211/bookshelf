/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Specifies the API routes for saved books.
 */

import express from 'express';
import { getAllBooks, createBook, changeBookStatus, removeBook } from '../controllers/book-controller.js';

let router = express.Router();

/**
 * Ensures that the user is logged in!
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @param {Function} next - The next middleware function
 */
function requireLogin(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: 'Login required' });
  }

  next();
}

router.use(requireLogin);

router.get('/', getAllBooks);
router.post('/', createBook);
router.put('/:id', changeBookStatus);
router.delete('/:id', removeBook);

export default router;