import React, { useEffect, useState } from "react";
import api from "../api/axiosClient";
import PermissionGate from "../components/PermissionGate.jsx";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPosts = () => {
    setLoading(true);
    api
      .get("/posts")
      .then((res) => setPosts(res.data.posts))
      .catch(() => setError("Could not load records."))
      .finally(() => setLoading(false));
  };

  useEffect(loadPosts, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    try {
      await api.post("/posts", { title, body });
      setTitle("");
      setBody("");
      loadPosts();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create record.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/posts/${id}`);
      loadPosts();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete record.");
    }
  };

  return (
    <div className="page">
      <section className="panel">
        <h1>Records</h1>
        <p className="muted">
          Every action button below is gated by role on both the client (for UX) and the
          server (for real security) — see <code>PermissionGate</code> and
          <code> authorizeRoles()</code>.
        </p>

        {error && <p className="auth-error">{error}</p>}

        <PermissionGate action="create">
          <form onSubmit={handleCreate} className="record-form">
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              placeholder="Body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button type="submit" className="btn btn--primary btn--sm">
              Create
            </button>
          </form>
        </PermissionGate>

        {loading ? (
          <p className="muted">Loading records…</p>
        ) : (
          <ul className="record-list">
            {posts.map((post) => (
              <li key={post.id} className="record">
                <div>
                  <p className="record__title">{post.title}</p>
                  <p className="record__body">{post.body}</p>
                  <span className={`tag tag--${post.authorRole}`}>{post.authorRole}</span>
                </div>
                <PermissionGate action="delete">
                  <button
                    className="btn btn--danger btn--sm"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete
                  </button>
                </PermissionGate>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
