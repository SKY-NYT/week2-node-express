require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Custom middleware: log every request (method, URL, status, time taken)
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`
    );
  });
  next();
});

// Built-in middleware: parse JSON request bodies so req.body is available
app.use(express.json());

// GET / -> home route
app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

// POST /user -> accepts name and email, responds "Hello, <name>!"
app.post("/user", (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: "Missing field: name and email are required" });
  }

  res.send(`Hello, ${name}!`);
});

// GET /user/:id -> responds "User <id> profile"
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler (e.g. malformed JSON body -> 400)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
