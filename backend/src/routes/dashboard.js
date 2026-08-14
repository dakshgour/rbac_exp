const express = require("express");
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const { permissions } = require("../data/permissions");

const router = express.Router();

router.use(authenticateToken);

// GET /api/dashboard - available to any authenticated user
router.get("/", (req, res) => {
  res.json({
    message: `Welcome, ${req.user.name || req.user.username}!`,
    role: req.user.role,
    permissions: permissions[req.user.role] || [],
  });
});

// GET /api/dashboard/admin - admin only
router.get("/admin", authorizeRoles("admin"), (req, res) => {
  res.json({ message: "This is the admin control panel.", secretMetric: 1337 });
});

// GET /api/dashboard/editor - admin + editor
router.get("/editor", authorizeRoles("admin", "editor"), (req, res) => {
  res.json({ message: "This is the editor workspace." });
});

module.exports = router;
