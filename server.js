const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
let books = [
    {
        id: 1,
        title: "Harry Potter",
        author: "J.K. Rowling"
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear"
    }
];
app.get("/", (req, res) => {
    res.send("Welcome to the Book REST API!");
});
app.get("/books", (req, res) => {
    res.json(books);
});
app.post("/books", (req, res) => {

    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });

});
app.put("/books/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json({
        message: "Book updated successfully",
        book
    });

});
app.delete("/books/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books.splice(index, 1);

    res.json({
        message: "Book deleted successfully"
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});