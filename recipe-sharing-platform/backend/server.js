require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

// ===============================
// Connect to MongoDB
// ===============================
connectDB();

// ===============================
// Middleware
// ===============================
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// Serve uploaded images
// ===============================
// Images inside:
// backend/uploads/
// can be accessed using:
// http://localhost:5000/uploads/filename.jpg
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ===============================
// API Routes
// ===============================
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);

// ===============================
// Test Route
// ===============================
app.get("/", (req, res) => {
  res.json({
    message: "RecipeHub API is running",
    status: "success",
  });
});

// ===============================
// Health Check
// ===============================
app.get("/api/health", (req, res) => {
  res.json({
    message: "RecipeHub server is healthy",
    status: "success",
  });
});

// ===============================
// 404 Handler
// ===============================
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
});

// ===============================
// Global Error Handler
// ===============================
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    message: err.message || "Something went wrong on the server",
  });
});

// ===============================
// Start Server
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(
    `Uploaded images are available at http://localhost:${PORT}/uploads/`
  );
});