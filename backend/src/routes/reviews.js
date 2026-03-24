const express = require("express");
const router = express.Router();
const { getReviews, addReview } = require("../controllers/reviews");
const { protect } = require("../middleware/auth");

router.get("/:hospitalId", getReviews);
router.post("/", protect, addReview);

module.exports = router;
