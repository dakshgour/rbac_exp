import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { jwtDecode } from "jwt-decode";
import * as authApi from "../api/authApi";
import { setAccessToken, setOnUnauthorized } from "../api/axiosClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authError, setAuthError] = useState("");

  const applySession = useCallback((token, userData) => {
    setAccessToken(token);
    // Decode the token client-side purely to display claims/expiry in the
    // UI (Section 2: "Decode token for user data"). Authorization
    // decisions always happen on the server via the middleware.
    try {
      const decoded = jwtDecode(token);
      setUser({ ...userData, exp: decoded.exp });
    } catch {
      setUser(userData);
    }
  }, []);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, []);

  // Force-logout hook wired into the axios response interceptor: if a
  // silent refresh fails, drop the client-side session immediately.
  useEffect(() => {
    setOnUnauthorized(() => clearSession());
  }, [clearSession]);

  // On first load, try to silently refresh using the httpOnly cookie so
  // a page reload doesn't force a re-login while the refresh token is
  // still valid.
  useEffect(() => {
    (async () => {
      try {
        const data = await authApi.refresh();
        applySession(data.accessToken, data.user);
      } catch {
        clearSession();
      } finally {
        setInitializing(false);
      }
    })();
  }, [applySession, clearSession]);

  const login = useCallback(
    async (username, password) => {
      setAuthError("");
      try {
        const data = await authApi.login(username, password);
        applySession(data.accessToken, data.user);
        return true;
      } catch (err) {
        const message = err.response?.data?.message || "Login failed. Please try again.";
        setAuthError(message);
        return false;
      }
    },
    [applySession]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Even if the network call fails, clear the local session.
    }
    clearSession();
  }, [clearSession]);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    initializing,
    authError,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
