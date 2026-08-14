// Simple in-memory "posts" resource used to demonstrate
// role-restricted create/edit/delete actions.
let posts = [
  { id: 1, title: "Welcome to the RBAC demo", body: "Only admins can delete this.", authorRole: "admin" },
  { id: 2, title: "Editors can create & edit", body: "But cannot delete posts.", authorRole: "editor" },
  { id: 3, title: "Viewers are read-only", body: "Viewers can see posts but not modify them.", authorRole: "viewer" },
];
let nextId = 4;

module.exports = {
  getAll: () => posts,
  getById: (id) => posts.find((p) => p.id === Number(id)),
  create: ({ title, body, authorRole }) => {
    const post = { id: nextId++, title, body, authorRole };
    posts.push(post);
    return post;
  },
  update: (id, updates) => {
    const post = posts.find((p) => p.id === Number(id));
    if (!post) return null;
    Object.assign(post, updates);
    return post;
  },
  remove: (id) => {
    const before = posts.length;
    posts = posts.filter((p) => p.id !== Number(id));
    return posts.length < before;
  },
};
