const Hospital = require("../models/Hospital");

// CREATE HOSPITAL (only hospital_admin)
exports.createHospital = async (req, res) => {
  try {
    const { name, location, contact, services, equipment, specialties } = req.body;

    const hospital = await Hospital.create({
      name,
      location,
      contact,
      services,
      equipment,
      specialties,
      admin: req.user.id,
    });

    res.status(201).json(hospital);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL HOSPITALS
exports.getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find().populate("admin", "name phone");
    res.json(hospitals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE HOSPITAL
exports.getHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id).populate("admin", "name phone");

    if (!hospital) {
      return res.status(404).json({ message: "Hospital not found" });
    }

    res.json(hospital);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};