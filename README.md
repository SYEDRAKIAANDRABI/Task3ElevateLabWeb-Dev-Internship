# Book Management REST API

## Objective

This project is a simple REST API built using Node.js and Express.js to perform CRUD (Create, Read, Update, Delete) operations on a list of books. The data is stored in memory using a JavaScript array, so no database is required.

---

## Technologies Used

- Node.js
- Express.js

---

## Project Structure

```
Task3/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## Installation

1. Open the project folder in Visual Studio Code.

2. Install dependencies.

```bash
npm install
```

3. Start the server.

```bash
npm start
```

or

```bash
node server.js
```

---

## Server

The server runs on

```
http://localhost:3000
```

---

## API Endpoints

### Home

```
GET /
```

Returns

```
Welcome to the Book REST API!
```

---

### Get All Books

```
GET /books
```

Returns all books.

Example Response

```json
[
    {
        "id":1,
        "title":"Harry Potter",
        "author":"J.K. Rowling"
    }
]
```

---

### Add a Book

```
POST /books
```

Request Body

```json
{
    "title":"The Alchemist",
    "author":"Paulo Coelho"
}
```

---

### Update a Book

```
PUT /books/:id
```

Example

```
PUT /books/1
```

Request Body

```json
{
    "title":"Updated Title",
    "author":"Updated Author"
}
```

---

### Delete a Book

```
DELETE /books/:id
```

Example

```
DELETE /books/1
```

---

## Features

- Retrieve all books
- Add a new book
- Update existing book
- Delete a book
- Uses Express.js
- Stores data in memory
- RESTful API implementation

