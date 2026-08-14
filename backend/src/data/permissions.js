// Central permissions map: role -> list of allowed actions.
// This mirrors the RBAC concept from the experiment (Section 6).
const permissions = {
  admin: ["create", "edit", "delete", "read"],
  editor: ["create", "edit", "read"],
  viewer: ["read"],
};

function roleHasPermission(role, action) {
  return Boolean(permissions[role] && permissions[role].includes(action));
}

module.exports = { permissions, roleHasPermission };
