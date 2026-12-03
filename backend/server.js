
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./src/config/database");
const carRoutes = require("./src/routes/carRoutes");
const serviceRoutes = require("./src/routes/serviceRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/cars", carRoutes);
app.use("/api/services", serviceRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Auto Dealer Backend Server is Running!");
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Auto Dealer API is healthy",
    timestamp: new Date()
  });
});

// Start server only when this file is run directly
if (require.main === module) {
  const startServer = async () => {
    try {
      await connectDB();

      app.listen(PORT, () => {
        console.log("Car routes loaded");
        console.log("Service routes loaded");
        console.log(`Server is running on port ${PORT}`);
      });
    } catch (error) {
      console.error("Failed to start server:", error.message);
      process.exit(1);
    }
  };

  startServer();
}

module.exports = app;
