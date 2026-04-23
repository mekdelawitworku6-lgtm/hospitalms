const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    specialization: {
      type: String,
      required: true, // e.g. "orthopedic", "pediatrics"
    },

    bio: {
      type: String,
    },

    experience: {
      type: Number, // years
      default: 0,
    },

    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    availability: [
      {
        day: String,   // e.g. "Monday"
        time: String,  // e.g. "9:00 - 12:00"
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);