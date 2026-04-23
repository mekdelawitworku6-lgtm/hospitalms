const Appointment = require("../models/Appointment");

// CREATE APPOINTMENT (PATIENT)
exports.createAppointment = async (req, res) => {
  try {
    const { doctor, lab, hospital, date, reason } = req.body;

    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor,
      lab,
      hospital,
      date,
      reason,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MY APPOINTMENTS (PATIENT)
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user.id,
    })
      .populate("doctor", "name specialization")
      .populate("lab", "name")
      .populate("hospital", "name location");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL APPOINTMENTS (ADMIN)
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name phone")
      .populate("doctor", "name specialization")
      .populate("lab", "name")
      .populate("hospital", "name location");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE STATUS (APPROVE / REJECT)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = status;
    await appointment.save();

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};