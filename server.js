// Import required modules
const express = require("express");
const mongoose = require("mongoose");

// Import routes
const postRoutes = require("./routes/postRoutes");

// Create express app
const app = express();

// Middleware to parse JSON data
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/postDB")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

// Use routes
app.use("/", postRoutes);

// Server listening port
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
