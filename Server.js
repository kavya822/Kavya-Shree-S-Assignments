const express = require("express");

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Hello Server!");
});

// About Route
app.get("/about", (req, res) => {
  res.send("This is the About Page.");
});

// Contact Route
app.get("/contact", (req, res) => {
  res.send("Contact us at: hello@example.com");
});

// Dynamic Route
app.get("/user/:name", (req, res) => {
  const name = req.params.name;
  res.send(`Hello, ${name}! Welcome to our server.`);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
