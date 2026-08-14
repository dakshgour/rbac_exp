import React, { useEffect, useState } from "react";
import api from "../api/axiosClient";

export default function AdminPanel() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard/admin")
      .then((res) => setData(res.data))
      .catch(() => setError("Access denied by server."));
  }, []);

  return (
    <div className="page">
      <section className="panel panel--admin">
        <span className="tag tag--admin">Level 3 clearance required</span>
        <h1>Admin Panel</h1>
        {error && <p className="auth-error">{error}</p>}
        {data && (
          <>
            <p className="muted">{data.message}</p>
            <p className="metric">{data.secretMetric}</p>
            <p className="muted small">
              This route is protected twice: <code>RoleRoute</code> hides it in the UI, and{" "}
              <code>authorizeRoles("admin")</code> rejects the request server-side even if
              someone bypasses the frontend.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
