import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import ClearanceBadge from "../components/ClearanceBadge.jsx";
import api from "../api/axiosClient";

const PERMISSION_LABELS = {
  create: "Create records",
  edit: "Edit records",
  delete: "Delete records",
  read: "View records",
};

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => setData(res.data))
      .catch(() => setError("Could not load dashboard data."));
  }, []);

  const expiresIn = user?.exp ? Math.max(0, user.exp * 1000 - Date.now()) : null;

  return (
    <div className="page">
      <div className="page__grid">
        <section className="panel">
          <h1>Console</h1>
          <p className="muted">{data?.message || "Loading welcome message…"}</p>
          {error && <p className="auth-error">{error}</p>}

          <h2 className="panel__subhead">Granted permissions</h2>
          <ul className="permission-list">
            {(data?.permissions || []).map((perm) => (
              <li key={perm}>
                <span className="dot" /> {PERMISSION_LABELS[perm] || perm}
              </li>
            ))}
          </ul>

          <h2 className="panel__subhead">Token</h2>
          <p className="muted small">
            Access token stored in memory only (never localStorage). Expires in{" "}
            {expiresIn !== null ? `${Math.round(expiresIn / 1000)}s` : "—"}. A refresh
            token in an httpOnly cookie silently renews it via the Axios response
            interceptor when it expires.
          </p>
        </section>

        <section className="panel panel--badge">
          <ClearanceBadge role={user?.role} name={user?.name} username={user?.username} />
        </section>
      </div>
    </div>
  );
}
