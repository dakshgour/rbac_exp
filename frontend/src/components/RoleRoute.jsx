import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Extends ProtectedRoute with Role-Based Access Control (Section 6 & 7).
// Usage: <Route element={<RoleRoute allow={["admin"]} />}>...</Route>
export default function RoleRoute({ allow = [] }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (!allow.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
