
# BookShelf

**Author:** Yasmin Castro
**Course:** CSC 372-01  
**Date:** December/10/2026

## Project Description

BookShelf is a full-stack web application that let's users to manage their personal reading collections and even discover new books from different genres. Users can search for books,remove books from their collection, update their reading status, and save them to their personal bookshelf.

## Live Website
Here:
https://bookshelf-lvgc.onrender.com

## Features

- Search for books using the Open Library API
- Log in/log out using GitHub OAuth
- Add books to a personal bookshelf
- View saved books
- Update reading status: Want to read, Reading, or Completed
- Remove books from the bookshelf
- Store user information and saved books in a PostgreSQL database
- Responsive layout for desktop and mobile devices

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- PostgreSQL (Neon)
- Open Library API
- Passport.js and GitHub OAuth
- Git and GitHub
- Render

## Project Structure

- `public/` - Frontend HTML, CSS, and JavaScript files.
- `routes/` - Express API and authentication routes.
- `controllers/` - Request handling and application logic.
- `models/` - Database queries and operations.
- `server.js` - Main Express server.
- `db.js` - PostgreSQL database connection.
- `passport-config.js` - GitHub OAuth configuration.
- `schema.sql` - Database table definitions.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/search?q=query | Search for books |
| GET | /api/books | Retrieve saved books |
| POST | /api/books | Add a book |
| PUT | /api/books/:id | Update reading status |
| DELETE | /api/books/:id | Remove a book |
| GET | /auth/github | Start GitHub login |
| GET | /auth/github/callback | Handle GitHub authentication |
| GET | /auth/user | Retrieve the authenticated user |
| POST | /auth/logout | Log out |

All personal bookshelf endpoints require authentication.

## Local Setup

1. Clone the GitHub repository.
2. Install dependencies using `npm install`.
3. Create a PostgreSQL database using Neon.
4. Execute the statements in `schema.sql`.
5. Register a GitHub OAuth application.
6. Create a `.env` file in the root directory with the following environment variables:
 
```env
DATABASE_URL=your_database_connection_string
PORT=3000
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/github/callback
SESSION_SECRET=your_session_secret
```
7. Start the application using `npm run dev`.
8. Open `http://localhost:3000` in a browser.

The `.env` file is excluded from Git to protect credentials that are sensitive!

## External API

BookShelf uses the Open Library Search API to retrieve book titles, authors, and cover images.

https://openlibrary.org/developers/api

## Deployment

The application is hosted on Render, with Neon providing the cloud PostgreSQL database. Production environment variables are configured securely through Render.


## Reflection

## Design Decisions

I created BookShelf inspired by one of the ideas you provide in your CSC 340 class from the summer. I wanted to do something that’s simple and easy to understand. I chose HTML, CSS, and vanilla JavaScript because they are simple. Separated the backend into routes, controllers, and models to keep the code clean.

## Challenges 

One of my biggest challenges was configuring GitHub OAuth for deployment. I resolved the login issue by checking the callback URLs, reviewing the Render logs, and switching browsers. Apparently github was down today so I thought it was me but when I opened it from chrome to safari it worked. 

## Learned
I learned how the frontend, backend, database, and API communicate with each other. I also gained experience with CRUD operations, authentication, debugging, and deploying a full-stack web application.

## Future Improvements

In the future, I would like to prevent duplicate books (if any) and allow users to rate books. I think that will be fun. 
