/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Defines the API route for searching books
 */

import express from 'express';
import { searchBooks } from '../controllers/search-controller.js';

let router = express.Router();

router.get('/', searchBooks);

export default router;