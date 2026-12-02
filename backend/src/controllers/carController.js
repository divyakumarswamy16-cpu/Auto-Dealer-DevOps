
const Car = require("../models/Car");

// Get all cars
const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Add a new car
const addCar = async (req, res) => {
    console.log("Received body:",req.body);
  try {
    console.log("Received body:",req.body);
    const car = await Car.create(req.body);
    
    res.status(201).json({
      message: "Car added successfully",
      car,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Get car by ID
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};// Update a car
const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({
      message: "Car updated successfully",
      car
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};// Delete a car
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found"
      });
    }

    res.status(200).json({
      message: "Car deleted successfully",
      car
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

module.exports = {
  getAllCars,
  addCar,
  getCarById,
  updateCar,
  deleteCar
};
