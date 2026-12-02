
const express = require("express");
const router = express.Router();

const {
  addService,
  getAllServices,
} = require("../controllers/serviceController");

// Get all service bookings
router.get("/", getAllServices);

// Add a new service booking
router.post("/", addService);

module.exports = router;
