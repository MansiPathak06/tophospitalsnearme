const express = require("express");
const router = express.Router();
const { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog } = require("../controllers/blogs");
const { protect } = require("../middleware/auth");
const { requireAdmin } = require("../middleware/rbac");

router.get("/", getBlogs);
router.get("/:id", getBlogById);
router.post("/", protect, requireAdmin, createBlog);
router.put("/:id", protect, requireAdmin, updateBlog);
router.delete("/:id", protect, requireAdmin, deleteBlog);

module.exports = router;
