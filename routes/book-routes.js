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

router.get('/', getAllBooks);
router.post('/', createBook);
router.put('/:id', changeBookStatus);
router.delete('/:id', removeBook);

export default router;