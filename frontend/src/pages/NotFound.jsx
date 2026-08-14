import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page page--center">
      <section className="panel panel--center">
        <span className="status-code">404</span>
        <h1>Route not found</h1>
        <p className="muted">This checkpoint doesn't exist.</p>
        <Link to="/" className="btn btn--primary">
          Return home
        </Link>
      </section>
    </div>
  );
}
