import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="page page--center">
      <section className="panel panel--center">
        <span className="status-code">403</span>
        <h1>Clearance insufficient</h1>
        <p className="muted">Your role doesn't have permission to view this area.</p>
        <Link to="/dashboard" className="btn btn--primary">
          Back to console
        </Link>
      </section>
    </div>
  );
}
