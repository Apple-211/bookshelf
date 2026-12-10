/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Handles database operations for the users.
 */

import pool from '../db.js';

/**
 * Finds or creates a user using their GitHub account.
 * @param {string} githubId - The user's GitHub ID.
 * @param {string} username - The user's GitHub username.
 * @return {Promise<Object>} user's database record.
 */
async function findOrCreateUser(githubId, username) {
  let result = await pool.query(
    `INSERT INTO users (github_id, username)
     VALUES ($1, $2)
     ON CONFLICT (github_id)
     DO UPDATE SET username = $2
     RETURNING *`,
    [githubId, username]
  );

  return result.rows[0];
}

/**
 * Retrieves a user by their database ID.
 * @param {number} userId - user's ID.
 * @return {Promise<Object>} - user's database record.
 */
async function getUserById(userId) {
  let result = await pool.query(
    'SELECT * FROM users WHERE id = $1',
    [userId]
  );

  return result.rows[0];
}

export { findOrCreateUser, getUserById };