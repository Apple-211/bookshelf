/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Handles the book searches, authentication, and bookshelf interactions
 */

'use strict';

let searchForm = document.getElementById('search-form');
let searchInput = document.getElementById('search-input');
let searchResults = document.getElementById('search-results');
let searchMessage = document.getElementById('search-message');
let savedBooks = document.getElementById('saved-books');
let shelfMessage = document.getElementById('shelf-message');
let username = document.getElementById('username');
let loginLink = document.getElementById('login-link');
let logoutButton = document.getElementById('logout-button');

let currentUser = null;
/**
 * Checks if the user is logged in or not
 */
async function checkLogin() {
    try {
        let response = await fetch('/auth/user');

        if (response.ok) {
            currentUser = await response.json();

            username.textContent = `Welcome, ${currentUser.username}!`;
            loginLink.hidden = true;
            logoutButton.hidden = false;
            await loadBooks();
        } else {
            currentUser = null;
            username.textContent = '';
            loginLink.hidden = false;
            logoutButton.hidden = true;
            shelfMessage.textContent = 'Log in with GitHub to manage your bookshelf.';
        }
    } catch (error) {
        console.error(error);
        shelfMessage.textContent = 'Unable to check login status.';
    }
}

/**
 * Logs the current user out of BookShelf.
 */
async function logout() {
    try {
        let response = await fetch('/auth/logout', {
            method: 'POST'
        });

        if (response.ok) {
            window.location.reload();
        } else {
            shelfMessage.textContent = 'Unable to log out.';
        }
    } catch (error) {
        console.error(error);
        shelfMessage.textContent = 'Logout failed.';
    }
}

/**
 * Searches for books using API (Open Library).
 * @param {Object} event - The form submission event.
 */
async function searchBooks(event) {
    event.preventDefault();

    let query = searchInput.value.trim();

    if (!query) {
        searchMessage.textContent = 'Please enter a search term.';
        return;
    }

    searchResults.innerHTML = '';
    searchMessage.textContent = 'Searching for books...';

    try {
        let response = await fetch(
            `/api/search?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error('Search failed');
        }

        let books = await response.json();

        searchMessage.textContent = `${books.length} books found.`;

        for (let book of books) {
            let card = createBookCard(book);

            let addButton = document.createElement('button');
            addButton.textContent = 'Add to Bookshelf';
            addButton.disabled = !currentUser;

            addButton.addEventListener('click', function () {
                saveBook(book, addButton);
            });

            card.appendChild(addButton);
            searchResults.appendChild(card);
        }
    } catch (error) {
        console.error(error);
        searchMessage.textContent = 'Unable to search for books.';
    }
}

/**
 * Creates a book card containing its cover, title, and author
 * @param {Object} book - The book's information
 * @return {HTMLElement} The completed book card
 */
function createBookCard(book) {
    let card = document.createElement('article');
    card.classList.add('book-card');

    let coverUrl = book.coverUrl || book.cover_url;

    if (coverUrl) {
        let cover = document.createElement('img');
        cover.src = coverUrl;
        cover.alt = `Cover of ${book.title}`;
        card.appendChild(cover);
    } else {
        let missingCover = document.createElement('p');
        missingCover.textContent = 'No cover available';
        card.appendChild(missingCover);
    }

    let title = document.createElement('h3');
    title.textContent = book.title;
    card.appendChild(title);

    let author = document.createElement('p');
    author.textContent = book.author || 'Unknown author';
    card.appendChild(author);

    return card;
}

/**
 * Saves a selected book to the user's bookshelf
 * @param {Object} book - Book to save
 * @param {HTMLElement} addButton - The selected book's Add button
 */
async function saveBook(book, addButton) {
    addButton.disabled = true;
    addButton.textContent = 'Adding...';

    try {
        let response = await fetch('/api/books', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(book)
        });

        if (!response.ok) {
            throw new Error('Failed to save book');
        }

        addButton.textContent = 'Added!';
        searchMessage.textContent = `"${book.title}" added to your bookshelf!`;

        await loadBooks();
    } catch (error) {
        console.error(error);
        searchMessage.textContent = 'Unable to save book.';
        addButton.disabled = false;
        addButton.textContent = 'Add to Bookshelf';
    }
}

/**
 * Retrieves and displays the user's saved books !
 */
async function loadBooks() {
    savedBooks.innerHTML = '';

    try {
        let response = await fetch('/api/books');

        if (!response.ok) {
            throw new Error('Failed to retrieve books');
        }

        let books = await response.json();

        if (books.length === 0) {
            shelfMessage.textContent = 'Your bookshelf is empty.';
            return;
        }

        shelfMessage.textContent = `You have ${books.length} saved book(s).`;

        for (let book of books) {
            let card = createBookCard(book);

            let status = document.createElement('select');
            status.setAttribute('aria-label', `Reading status for ${book.title}`);

            let statuses = ['Want to read', 'Reading', 'Completed'];

            for (let readingStatus of statuses) {
                let option = document.createElement('option');
                option.value = readingStatus;
                option.textContent = readingStatus;
                status.appendChild(option);
            }

            status.value = book.status;

            status.addEventListener('change', function () {
                updateStatus(book.id, status.value);
            });

            card.appendChild(status);

            let removeButton = document.createElement('button');
            removeButton.textContent = 'Remove from Bookshelf';

            removeButton.addEventListener('click', function () {
                removeBook(book.id);
            });

            card.appendChild(removeButton);
            savedBooks.appendChild(card);
        }
    } catch (error) {
        console.error(error);
        shelfMessage.textContent = 'Unable to retrieve saved books.';
    }
}

/**
 * Updates the reading status of a saved book.
 * @param {number} bookId - The ID of the saved book.
 * @param {string} status - The new reading status.
 */
async function updateStatus(bookId, status) {
    try {
        let response = await fetch(`/api/books/${bookId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: status })
        });

        if (!response.ok) {
            throw new Error('Failed to update status');
        }

        shelfMessage.textContent = 'Reading status updated!';
    } catch (error) {
        console.error(error);
        await loadBooks();
        shelfMessage.textContent = 'Unable to update reading status.';
    }
}

/**
 * Removes a book from the user's bookshelf.
 * @param {number} bookId - The ID of the book to remove.
 */
async function removeBook(bookId) {
    try {
        let response = await fetch(`/api/books/${bookId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to remove book');
        }

        await loadBooks();
        shelfMessage.textContent = 'Book removed successfully!';
    } catch (error) {
        console.error(error);
        shelfMessage.textContent = 'Unable to remove book.';
    }
}

searchForm.addEventListener('submit', searchBooks);
logoutButton.addEventListener('click', logout);
checkLogin();