const express = require("express");
const router = express.Router();

const doctorController = require("../controllers/doctor.controller");
const protect = require("../middleware/auth.middleware");
const roleCheck = require("../middleware/role.middleware");

// create doctor (only hospital_admin)
router.post(
  "/",
  protect,
  roleCheck(["hospital_admin"]),
  doctorController.createDoctor
);

// get all doctors (public)
router.get("/", doctorController.getDoctors);

// get single doctor (public)
router.get("/:id", doctorController.getDoctor);

module.exports = router;