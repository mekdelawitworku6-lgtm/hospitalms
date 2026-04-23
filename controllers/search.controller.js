const Doctor = require("../models/Doctor");
const Hospital = require("../models/Hospital");
const Lab = require("../models/Lab");

exports.search = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({ message: "Search query required" });
    }

    // Doctors search
    const doctors = await Doctor.find({
      specialization: { $regex: query, $options: "i" },
    }).populate("hospital", "name location");

    // Hospitals search
    const hospitals = await Hospital.find({
      $or: [
        { services: { $regex: query, $options: "i" } },
        { specialties: { $regex: query, $options: "i" } },
        { equipment: { $regex: query, $options: "i" } },
      ],
    });

    // Labs search
    const labs = await Lab.find({
      services: { $regex: query, $options: "i" },
    });

    res.json({
      doctors,
      hospitals,
      labs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};