"use client";

import { AuthProvider } from "../../components/AuthProvider";

export default function DashboardLayout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
