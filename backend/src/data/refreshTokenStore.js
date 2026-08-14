// Tracks currently-valid refresh tokens so we can revoke them on logout.
// In a real system this would live in Redis/DB, not memory.
const validTokens = new Set();

module.exports = {
  add: (token) => validTokens.add(token),
  has: (token) => validTokens.has(token),
  remove: (token) => validTokens.delete(token),
};
