"use client";

import { AuthProvider } from "../../components/AuthProvider";

export default function ProtectedLayout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
