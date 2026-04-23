const Doctor = require("../models/Doctor");

// CREATE DOCTOR
exports.createDoctor = async (req, res) => {
  try {
    const { name, specialization, bio, experience, hospital, availability } = req.body;

    const doctor = await Doctor.create({
      name,
      specialization,
      bio,
      experience,
      hospital,
      availability,
    });

    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL DOCTORS
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("hospital", "name location");
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE DOCTOR
exports.getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate("hospital");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};