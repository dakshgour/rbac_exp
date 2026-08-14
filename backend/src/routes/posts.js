const express = require("express");
const posts = require("../data/posts");
const { authenticateToken, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// All post routes require a valid access token.
router.use(authenticateToken);

// GET /api/posts - everyone (admin, editor, viewer) can read
router.get("/", (req, res) => {
  res.json({ posts: posts.getAll() });
});

// POST /api/posts - admin + editor only
router.post("/", authorizeRoles("admin", "editor"), (req, res) => {
  const { title, body } = req.body || {};
  if (!title || !body) {
    return res.status(400).json({ message: "title and body are required" });
  }
  const post = posts.create({ title, body, authorRole: req.user.role });
  res.status(201).json({ post });
});

// PUT /api/posts/:id - admin + editor only
router.put("/:id", authorizeRoles("admin", "editor"), (req, res) => {
  const updated = posts.update(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ message: "Post not found" });
  res.json({ post: updated });
});

// DELETE /api/posts/:id - admin only
router.delete("/:id", authorizeRoles("admin"), (req, res) => {
  const ok = posts.remove(req.params.id);
  if (!ok) return res.status(404).json({ message: "Post not found" });
  res.status(204).send();
});

module.exports = router;
