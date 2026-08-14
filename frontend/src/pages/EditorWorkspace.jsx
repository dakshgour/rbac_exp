import React, { useEffect, useState } from "react";
import api from "../api/axiosClient";

export default function EditorWorkspace() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard/editor")
      .then((res) => setData(res.data))
      .catch(() => setError("Access denied by server."));
  }, []);

  return (
    <div className="page">
      <section className="panel panel--editor">
        <span className="tag tag--editor">Level 2 clearance required</span>
        <h1>Editor Desk</h1>
        {error && <p className="auth-error">{error}</p>}
        {data && <p className="muted">{data.message}</p>}
      </section>
    </div>
  );
}
