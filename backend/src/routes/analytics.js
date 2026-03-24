const express = require("express");
const router = express.Router();
const { getAnalytics } = require("../controllers/analytics");
const { protect } = require("../middleware/auth");
const { requireAdmin } = require("../middleware/rbac");

router.get("/", protect, requireAdmin, getAnalytics);

module.exports = router;
