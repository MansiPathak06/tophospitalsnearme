const express = require("express");
const router = express.Router();
const {
  getHospitals,
  getHospitalById,
  createHospital,
  updateHospital,
  deleteHospital,
} = require("../controllers/hospitals");
const { protect } = require("../middleware/auth");
const { requireAdmin, requireStaff } = require("../middleware/rbac");

// Public routes
router.get("/", getHospitals);
router.get("/:id", getHospitalById);

// Protected routes
router.post("/", protect, requireStaff, createHospital);
router.put("/:id", protect, requireAdmin, updateHospital);
router.delete("/:id", protect, requireAdmin, deleteHospital);

module.exports = router;
