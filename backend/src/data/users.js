const bcrypt = require("bcryptjs");

/**
 * In-memory user "database" for demo purposes.
 * Passwords are hashed at startup with bcrypt.
 *
 * Default demo accounts (password is the same as the username):
 *   admin  / admin123
 *   editor / editor123
 *   viewer / viewer123
 */
const rawUsers = [
  { id: 1, username: "admin", password: "admin123", role: "admin", name: "Ava Admin" },
  { id: 2, username: "editor", password: "editor123", role: "editor", name: "Ethan Editor" },
  { id: 3, username: "viewer", password: "viewer123", role: "viewer", name: "Vera Viewer" },
];

const users = rawUsers.map((u) => ({
  ...u,
  passwordHash: bcrypt.hashSync(u.password, 10),
}));

function findByUsername(username) {
  return users.find((u) => u.username.toLowerCase() === String(username).toLowerCase());
}

function findById(id) {
  return users.find((u) => u.id === Number(id));
}

module.exports = { users, findByUsername, findById };
