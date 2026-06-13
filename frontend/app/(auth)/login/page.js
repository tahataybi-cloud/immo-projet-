"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";
import { DEMO_EMAIL, DEMO_PASSWORD, DEMO_USER } from "../../../lib/demoAuth";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // Local demo login for development without backend.
    if (form.email === DEMO_EMAIL && form.password === DEMO_PASSWORD) {
      login("demo-token", DEMO_USER);
      router.push("/dashboard");
      return;
    }

    try {
      const data = await api.post("/auth/login", form);
      login(data.token, data.user);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Invalid credentials");
    }
  };

  const fillDemo = () => {
    setForm({ email: DEMO_EMAIL, password: DEMO_PASSWORD });
    setError("");
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-6">
        <h1 className="text-2xl font-bold">Agent Login</h1>
        {error ? <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p> : null}

        <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
          Demo login: <span className="font-semibold">{DEMO_EMAIL}</span> / <span className="font-semibold">{DEMO_PASSWORD}</span>
        </div>

        <input className="input" type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary w-full">Login</button>
        <button type="button" className="btn-muted w-full" onClick={fillDemo}>Use Demo Credentials</button>
        <p className="text-sm text-slate-600">
          No account? <Link href="/register" className="text-brand-700">Register</Link>
        </p>
      </form>
    </main>
  );
}
