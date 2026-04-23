const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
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
      type: [String], // e.g. ["orthopedic", "maternity", "lab"]
      default: [],
    },

    equipment: {
      type: [String], // e.g. ["MRI", "X-ray", "CT scan"]
      default: [],
    },

    specialties: {
      type: [String], // e.g. ["bone", "child", "women"]
      default: [],
    },

    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hospital", hospitalSchema);