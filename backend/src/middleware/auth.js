const { verifyAccessToken } = require("../utils/tokens");

/**
 * Verifies the Bearer access token attached by the Axios interceptor
 * on the frontend. Responds 401 for missing/invalid/expired tokens so
 * the frontend's response interceptor can trigger a refresh.
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Access token missing" });
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = payload; // { userId, username, role, name }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Access token invalid or expired" });
  }
}

/**
 * Restricts a route to a set of allowed roles (RBAC).
 * Usage: authorizeRoles("admin", "editor")
 */
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Role '${req.user.role}' is not permitted to perform this action`,
      });
    }
    next();
  };
}

module.exports = { authenticateToken, authorizeRoles };
