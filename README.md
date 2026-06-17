# Online Bookstore Management API

A RESTful backend API for managing an online bookstore's book inventory, built with **Node.js**, **Express**, and **MongoDB**.

> CS 224 – Web Technologies | Assignment No. 02 | Department of Computer Science, UET Peshawar

## Features

- Full CRUD operations on books (Create, Read, Update, Delete)
- MongoDB schema with validation (Mongoose)
- Search by author and/or genre via query parameters
- Pagination for large book lists
- Custom request-logging middleware (method, endpoint, timestamp)
- Centralized error handling with proper HTTP status codes
- Environment variables managed via `dotenv`

## Tech Stack

- Node.js
- Express.js
- MongoDB (local or MongoDB Atlas)
- Mongoose
- dotenv, body-parser

## Project Structure

```
bookstore-api/
├── config/
│   └── db.js              # MongoDB connection logic
├── middleware/
│   ├── logger.js           # Request logger middleware
│   └── errorHandler.js     # 404 + global error handler
├── models/
│   └── Book.js              # Mongoose Book schema
├── routes/
│   └── books.js             # All /api/books CRUD + search/pagination routes
├── server.js                 # App entry point
├── package.json
├── .env.example              # Template for environment variables
├── .env                       # Local environment variables (not committed with real credentials)
├── postman_collection.json   # Postman collection for testing all routes
└── README.md
```

## Setup & Installation

1. **Clone the repository / extract the zip file**
   ```bash
   cd bookstore-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your MongoDB connection string:
   ```bash
   cp .env.example .env
   ```
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bookstoreDB
   NODE_ENV=development
   ```

4. **Run the server**
   ```bash
   npm start
   # or, for auto-restart during development:
   npm run dev
   ```

   The server starts at `http://localhost:5000`.

## Book Schema

| Field          | Type    | Required | Default |
|-----------------|---------|----------|---------|
| title           | String  | Yes      | —       |
| author          | String  | Yes      | —       |
| genre           | String  | No       | "General" |
| price           | Number  | Yes      | —       |
| publishedDate   | Date    | No       | —       |
| inStock         | Boolean | No       | true    |

## API Endpoints

| Endpoint            | Method | Description                  |
|----------------------|--------|-------------------------------|
| `/api/books`          | GET    | Get all books (supports search & pagination) |
| `/api/books/:id`      | GET    | Get a single book by ID       |
| `/api/books`          | POST   | Add a new book                |
| `/api/books/:id`      | PUT    | Update an existing book by ID |
| `/api/books/:id`      | DELETE | Delete a book by ID           |

### Search & Pagination

```
GET /api/books?author=Rowling&genre=Fantasy&page=1&limit=10
```

- `author` — partial, case-insensitive match
- `genre` — partial, case-insensitive match
- `page` — page number (default 1)
- `limit` — results per page (default 10)

### Example Request Bodies

**POST /api/books**
```json
{
  "title": "Harry Potter and the Sorcerer's Stone",
  "author": "J.K. Rowling",
  "genre": "Fantasy",
  "price": 12.99,
  "publishedDate": "1997-06-26",
  "inStock": true
}
```

**PUT /api/books/:id**
```json
{
  "price": 9.99,
  "inStock": false
}
```

### HTTP Status Codes Used

| Code | Meaning      | When                                       |
|------|--------------|---------------------------------------------|
| 200  | OK           | Successful GET, PUT, DELETE                  |
| 201  | Created      | Successful POST                              |
| 400  | Bad Request  | Missing required fields, validation errors   |
| 404  | Not Found    | Book ID or route doesn't exist               |
| 500  | Server Error | Unexpected server/database error             |

## Testing

A Postman collection (`postman_collection.json`) is included covering all routes:
1. Open Postman
2. Import → select `postman_collection.json`
3. Set the `baseUrl` variable (default: `http://localhost:5000`)
4. Run each request

## Deployment

This API can be deployed to platforms such as Render, Railway, or Vercel, with MongoDB Atlas as the cloud database. Make sure to set the `MONGO_URI` and `PORT` environment variables on the hosting platform's dashboard.

## Author

Submitted as part of CS 224 – Web Technologies, Assignment No. 02.
