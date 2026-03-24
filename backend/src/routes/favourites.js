const express = require("express");
const router = express.Router();
const { getFavourites, addFavourite, removeFavourite } = require("../controllers/favourites");
const { protect } = require("../middleware/auth");

router.get("/", protect, getFavourites);
router.post("/", protect, addFavourite);
router.delete("/:hospitalId", protect, removeFavourite);

module.exports = router;
