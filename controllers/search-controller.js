/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Gets book information from the Open Library API.
 */

/**
 * Searches Open Library for books matching a search term.
 * @param {Object} req - request object
 * @param {Object} res - response object
 */
async function searchBooks(req, res) {
  try {
    let query = req.query.q;

    if (typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Search term is required' });
    }

    let url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`;

    let response = await fetch(url);

    if (!response.ok) {
      return res.status(502).json({ error: 'Open Library request failed' });
    }

    let data = await response.json();
    let books = [];

    for (let book of data.docs) {
      books.push({
        title: book.title,
        author: book.author_name ? book.author_name.join(', ') : 'Unknown',
        coverUrl: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : null
      });
    }

    res.status(200).json(books);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to search books' });
  }
}

export { searchBooks };