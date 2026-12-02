
const Service = require("../models/Service");

// Add a new service booking
const addService = async (req, res) => {
  try {
    const {
      ownerName,
      carName,
      carNumber,
      serviceDate,
      serviceType,
    } = req.body;

    const service = new Service({
      ownerName,
      carName,
      carNumber,
      serviceDate,
      serviceType,
    });

    const savedService = await service.save();

    res.status(201).json({
      message: "Service booked successfully!",
      service: savedService,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to book service",
      error: error.message,
    });
  }
};

// Get all service bookings
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve services",
      error: error.message,
    });
  }
};

module.exports = {
  addService,
  getAllServices,
};
