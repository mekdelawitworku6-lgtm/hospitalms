const express = require("express");
const router = express.Router();

const labController = require("../controllers/lab.controller");
const protect = require("../middleware/auth.middleware");
const roleCheck = require("../middleware/role.middleware");

// create lab (only hospital_admin)
router.post(
  "/",
  protect,
  roleCheck(["hospital_admin"]),
  labController.createLab
);

// get all labs (public)
router.get("/", labController.getLabs);

// get single lab (public)
router.get("/:id", labController.getLab);

module.exports = router;
