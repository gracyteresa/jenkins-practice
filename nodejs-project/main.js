const express = require("express");
const app = express();

// Define port
const PORT = 3000;

// Define a simple route
app.get("/", (req, res) => {
  res.send("Hello World! Node.js app is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
