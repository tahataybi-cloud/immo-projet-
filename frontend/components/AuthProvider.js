"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const isJwtLike = (token) => {
  if (typeof token !== "string") return false;
  const value = token.trim();
  if (!value || value === "undefined" || value === "null" || value === "demo-token") return false;
  return value.split(".").length === 3;
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (isJwtLike(savedToken)) {
      setToken(savedToken.trim());
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const login = (nextToken, nextUser) => {
    const safeToken = isJwtLike(nextToken) ? nextToken.trim() : null;
    setToken(safeToken);
    setUser(nextUser);
    if (safeToken) localStorage.setItem("token", safeToken);
    else localStorage.removeItem("token");
    localStorage.setItem("user", JSON.stringify(nextUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const value = useMemo(() => ({ token, user, login, logout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
