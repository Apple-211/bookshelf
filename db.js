/*
 * Name: Yasmin Castro
 * Date: 12/08/2026
 * CSC 372-01
 *
 * Establishes a connection to the Neon PostgreSQL database.
 */

import pg from 'pg';

let pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

export default pool;