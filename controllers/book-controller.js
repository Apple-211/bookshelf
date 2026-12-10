/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Handles incoming requests related to saved books.
 */

import { getBooks, addBook, updateBook, deleteBook } from '../models/book-model.js';

/**
 * Retrieves saved books and sends them to the client.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function getAllBooks(req, res) {
  try {
    let books = await getBooks(req.user.id);
    res.status(200).json(books);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to retrieve books' });
  }
}

/**
 * Creates a new book on the user's bookshelf.
 * @param {Object} req - The request object.
 * @param {Object} res - The response obj.
 */
async function createBook(req, res) {
  try {
    let { title, author, coverUrl } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    let book = await addBook(req.user.id, title, author, coverUrl);
    res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add book' });
  }
}

/**
 * Changes the reading status of a saved book.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function changeBookStatus(req, res) {
  try {
    let bookId = Number(req.params.id);
    let { status } = req.body;
    let validStatuses = ['Want to read', 'Reading', 'Completed'];

    if (!Number.isInteger(bookId) || bookId <= 0) {
      return res.status(400).json({ error: 'Invalid book ID' });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid reading status' });
    }

    let book = await updateBook(req.user.id, bookId, status);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update book' });
  }
}


/**
 * Removes a saved book from the user's bookshelf.
 * @param {Object} req - request object
 * @param {Object} res - response object
 */
async function removeBook(req, res) {
  try {
    let bookId = Number(req.params.id);

    if (!Number.isInteger(bookId) || bookId <= 0) {
      return res.status(400).json({ error: 'Invalid book ID' });
    }

    let book = await deleteBook(req.user.id, bookId);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete book' });
  }
}

export { getAllBooks, createBook, changeBookStatus, removeBook };