/*
 * Name: Yasmin Castro
 * Date: 12/08/2026
 * CSC 372-01
 *
 * Creates the database tables for BookShelf. Right now just have 2.
 */

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  github_id TEXT UNIQUE NOT NULL,
  username TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  author TEXT,
  cover_url TEXT,
  status TEXT DEFAULT 'Want to read'
);