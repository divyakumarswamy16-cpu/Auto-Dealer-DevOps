
const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  ownerName: {
    type: String,
    required: true,
  },
  carName: {
    type: String,
    required: true,
  },
  carNumber: {
    type: String,
    required: true,
  },
  serviceDate: {
    type: Date,
    required: true,
  },
  serviceType: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Service = mongoose.model("Service", serviceSchema);

module.exports = Service;
