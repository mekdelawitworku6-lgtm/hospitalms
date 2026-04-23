const express = require("express");
const router = express.Router();

const hospitalController = require("../controllers/hospital.controller");
const protect = require("../middleware/auth.middleware");
const roleCheck = require("../middleware/role.middleware");

// create hospital (only admin)
router.post(
  "/",
  protect,
  roleCheck(["hospital_admin"]),
  hospitalController.createHospital
);

// get all hospitals (public)
router.get("/", hospitalController.getHospitals);

// get single hospital (public)
router.get("/:id", hospitalController.getHospital);

module.exports = router;