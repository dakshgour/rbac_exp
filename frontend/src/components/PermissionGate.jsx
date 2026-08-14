import { useAuth } from "../context/AuthContext.jsx";

const PERMISSIONS = {
  admin: ["create", "edit", "delete", "read"],
  editor: ["create", "edit", "read"],
  viewer: ["read"],
};

// Mirrors Experiment 3, Section 8 (Conditional Rendering Based on Roles):
// {user.role === "admin" && <button>Delete Post</button>}
// generalized into a reusable gate driven by an action rather than a
// hard-coded role check, so intent stays readable at call sites.
export default function PermissionGate({ action, children, fallback = null }) {
  const { user } = useAuth();
  const allowed = user && PERMISSIONS[user.role]?.includes(action);
  return allowed ? children : fallback;
}
