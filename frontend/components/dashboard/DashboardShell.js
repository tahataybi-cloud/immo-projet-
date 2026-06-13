"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../AuthProvider";
import Sidebar from "./Sidebar";

export default function DashboardShell({ children, title, subtitle = "Manage your real estate workflow from one place." }) {
  const router = useRouter();
  const { token } = useAuth();

  useEffect(() => {
    // Prevent redirecting during initial state hydration
    const saved = localStorage.getItem("token");
    if (token === null && !saved) {
      router.push("/login");
    }
  }, [token, router]);

  return (
    <main className="min-h-screen px-4 py-6 lg:px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-[280px,1fr]">
          <Sidebar />
          <section className="space-y-4">{children}</section>
        </div>
      </div>
    </main>
  );
}
