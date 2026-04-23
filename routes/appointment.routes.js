const express = require("express");
const router = express.Router();

const controller = require("../controllers/appointment.controller");
const protect = require("../middleware/auth.middleware");

// PATIENT
router.post("/", protect, controller.createAppointment);
router.get("/me", protect, controller.getMyAppointments);

// ADMIN
router.get("/", protect, controller.getAllAppointments);
router.put("/:id", protect, controller.updateStatus);

module.exports = router;