const express = require("express");
const router = express.Router();
const { getDoctorsByHospital, createDoctor, updateDoctor, deleteDoctor } = require("../controllers/doctors");
const { protect } = require("../middleware/auth");
const { requireAdmin, requireStaff } = require("../middleware/rbac");

router.get("/:hospitalId", getDoctorsByHospital);
router.post("/", protect, requireStaff, createDoctor);
router.put("/:id", protect, requireAdmin, updateDoctor);
router.delete("/:id", protect, requireAdmin, deleteDoctor);

module.exports = router;
