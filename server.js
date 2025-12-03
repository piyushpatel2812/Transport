// Simple backend server for website using Node.js + Express

const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Allow JSON & form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Example API: test route
app.get("/api/test", (req, res) => {
  res.json({
    status: "success",
    message: "Backend is running correctly!"
  });
});

// Example API: Contact form handler
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.json({ success: false, error: "All fields required" });
  }

  console.log("Contact form data:", req.body);

  res.json({
    success: true,
    message: "Your message has been received!"
  });
});

// SPA support (optional)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
