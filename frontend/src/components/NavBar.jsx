import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function NavBar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="nav">
      <div className="nav__brand">
        <span className="nav__mark">◈</span>
        <span>ACCESS·CTRL</span>
      </div>

      {isAuthenticated && (
        <nav className="nav__links">
          <NavLink to="/dashboard" className="nav__link">
            Console
          </NavLink>
          <NavLink to="/posts" className="nav__link">
            Records
          </NavLink>
          {user?.role === "editor" && (
            <NavLink to="/editor" className="nav__link">
              Editor Desk
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className="nav__link">
              Admin Panel
            </NavLink>
          )}
        </nav>
      )}

      <div className="nav__right">
        {isAuthenticated ? (
          <>
            <span className="nav__user">{user?.username}</span>
            <button className="btn btn--ghost" onClick={handleLogout}>
              Sign out
            </button>
          </>
        ) : (
          <NavLink to="/login" className="btn btn--ghost">
            Sign in
          </NavLink>
        )}
      </div>
    </header>
  );
}
