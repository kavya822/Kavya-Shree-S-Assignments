const express = require("express");
const app = express();

app.use(express.json());

// Sample Data
let books = [
  { id: 1, title: "The Alchemist", authorId: 1 },
  { id: 2, title: "Harry Potter", authorId: 2 },
];

let authors = [
  { id: 1, name: "Paulo Coelho" },
  { id: 2, name: "J.K. Rowling" },
];

// Home route (to avoid Cannot GET /)
app.get("/", (req, res) => {
  res.send("Bookstore API is running");
});

// ---------------- BOOK ROUTES ----------------

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Get book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// Add book
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    authorId: req.body.authorId,
  };
  books.push(newBook);
  res.json(newBook);
});

// ---------------- AUTHOR ROUTES ----------------

// Get all authors
app.get("/authors", (req, res) => {
  res.json(authors);
});

// Get books by author
app.get("/authors/:id/books", (req, res) => {
  const result = books.filter((b) => b.authorId == req.params.id);
  res.json(result);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
