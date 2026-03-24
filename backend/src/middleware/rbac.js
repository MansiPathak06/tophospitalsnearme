/**
 * Role-Based Access Control middleware
 * Usage: router.put("/", protect, requireRole("admin"), handler)
 */

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(" or ")}`,
      });
    }
    next();
  };
};

// Shortcut helpers
const requireAdmin = requireRole("admin");
const requireStaff = requireRole("admin", "staff");

module.exports = { requireRole, requireAdmin, requireStaff };
