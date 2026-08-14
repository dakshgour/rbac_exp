const express = require("express");
const bcrypt = require("bcryptjs");
const { findByUsername, findById } = require("../data/users");
const refreshTokenStore = require("../data/refreshTokenStore");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require("../utils/tokens");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

const REFRESH_COOKIE_NAME = "refreshToken";
const isProd = process.env.NODE_ENV === "production";

const refreshCookieOptions = {
  httpOnly: true,
  secure: isProd, // requires HTTPS in production (Render/Vercel both provide this)
  sameSite: isProd ? "none" : "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const user = findByUsername(username);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  refreshTokenStore.add(refreshToken);

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions);

  res.json({
    accessToken,
    user: { id: user.id, username: user.username, role: user.role, name: user.name },
  });
});

// POST /api/auth/refresh
// Reads the httpOnly refresh cookie and issues a fresh access token.
router.post("/refresh", (req, res) => {
  const token = req.cookies ? req.cookies[REFRESH_COOKIE_NAME] : null;

  if (!token || !refreshTokenStore.has(token)) {
    return res.status(401).json({ message: "Refresh token missing or revoked" });
  }

  try {
    const payload = verifyRefreshToken(token);
    const user = findById(payload.userId);
    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    const accessToken = signAccessToken(user);
    res.json({
      accessToken,
      user: { id: user.id, username: user.username, role: user.role, name: user.name },
    });
  } catch (err) {
    refreshTokenStore.remove(token);
    res.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions);
    return res.status(401).json({ message: "Refresh token invalid or expired" });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  const token = req.cookies ? req.cookies[REFRESH_COOKIE_NAME] : null;
  if (token) {
    refreshTokenStore.remove(token);
  }
  res.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions);
  res.json({ message: "Logged out" });
});

// GET /api/auth/me - returns the current user based on the access token
router.get("/me", authenticateToken, (req, res) => {
  const user = findById(req.user.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ user: { id: user.id, username: user.username, role: user.role, name: user.name } });
});

module.exports = router;
