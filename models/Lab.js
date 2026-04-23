const mongoose = require("mongoose");

const labSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    contact: {
      type: String,
    },

    services: {
      type: [String], // e.g. ["blood test", "x-ray", "mri"]
      default: [],
    },

    equipment: {
      type: [String], // e.g. ["microscope", "CT scanner"]
      default: [],
    },

    workingHours: {
      type: String,
      default: "24/7",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lab", labSchema);