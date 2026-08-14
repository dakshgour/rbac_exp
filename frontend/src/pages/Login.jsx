import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const DEMO_ACCOUNTS = [
  { role: "admin", username: "admin", password: "admin123" },
  { role: "editor", username: "editor", password: "editor123" },
  { role: "viewer", username: "viewer", password: "viewer123" },
];

export default function Login() {
  const { login, isAuthenticated, authError } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || "/dashboard";
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await login(username, password);
    setSubmitting(false);
    if (ok) navigate("/dashboard", { replace: true });
  };

  const fillDemo = (account) => {
    setUsername(account.username);
    setPassword(account.password);
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-card__header">
          <span className="nav__mark">◈</span>
          <h1>Request Access</h1>
          <p>Sign in with your credentials to receive a clearance token.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {authError && <p className="auth-error">{authError}</p>}

          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? "Verifying…" : "Authenticate"}
          </button>
        </form>

        <div className="demo-accounts">
          <p>Demo clearances (click to autofill):</p>
          <div className="demo-accounts__list">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.role}
                type="button"
                className={`chip chip--${acc.role}`}
                onClick={() => fillDemo(acc)}
              >
                {acc.role}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
