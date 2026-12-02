
const express = require("express");
const router = express.Router();
console.log("Car routes loaded");
const {
  getAllCars,
  addCar,
  getCarById,
  updateCar,
  deleteCar
} = require("../controllers/carController");

// Get all cars
router.get("/", getAllCars);

// Add a new car
router.post("/", addCar);

// Get car by ID
router.get("/:id", getCarById);
router.put("/:id", updateCar);
router.delete("/:id", deleteCar);
module.exports = router;
