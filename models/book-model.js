/*
 * Name: Yasmin Castro
 * Date: 12/08/2026
 * CSC 372-01
 *
 * Sorts out database operations for books.
 */

import pool from '../db.js';

/**
 * Retrieves all saved books belonging to a user.
 * @param {number} userId - The user's ID.
 * @return {Promise<Array>} The user's saved books
 */
async function getBooks(userId) {
  let result = await pool.query(
    'SELECT * FROM books WHERE user_id = $1',
    [userId]
  );

  return result.rows;
}

/**
 * Adds a new book to a user's bookshelf!
 * @param {number} userId 
 * @param {string} title - The book's title
 * @param {string} author - The book's author.
 * @param {string} coverUrl - The book's cover image URL.
 * @return {Promise<Object>} The newly added book.
 */
async function addBook(userId, title, author, coverUrl) {
  let result = await pool.query(
    `INSERT INTO books (user_id, title, author, cover_url)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [userId, title, author, coverUrl]
  );

  return result.rows[0];
}

/**
 * Updates the reading status of a saved book.
 * @param {number} userId 
 * @param {number} bookId 
 * @param {string} status - The new reading status!
 * @return {Promise<Object>} The updated book.
 */
async function updateBook(userId, bookId, status) {
  let result = await pool.query(
    `UPDATE books SET status = $1
     WHERE id = $2 AND user_id = $3
     RETURNING *`,
    [status, bookId, userId]
  );

  return result.rows[0];
}

/**
 * Removes a book from a user's bookshelf.
 * @param {number} userId 
 * @param {number} bookId - book's ID
 * @return {Promise<Object>} The deleted book.
 */
async function deleteBook(userId, bookId) {
  let result = await pool.query(
    `DELETE FROM books
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [bookId, userId]
  );

  return result.rows[0];
}

export { getBooks, addBook, updateBook, deleteBook };