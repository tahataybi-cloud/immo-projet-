"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";
import { DEMO_EMAIL, DEMO_PASSWORD, DEMO_USER } from "../../../lib/demoAuth";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // Local demo access without backend.
    if (form.email === DEMO_EMAIL && form.password === DEMO_PASSWORD) {
      login("demo-token", { ...DEMO_USER, name: form.name || DEMO_USER.name });
      router.push("/dashboard");
      return;
    }

    try {
      const data = await api.post("/auth/register", form);
      login(data.token, data.user);
      router.push("/dashboard");
    } catch {
      setError(`Backend unavailable. Use demo account: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-6">
        <h1 className="text-2xl font-bold">Create Agent Account</h1>
        {error ? <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p> : null}
        <input className="input" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary w-full">Register</button>
        <p className="text-sm text-slate-600">
          Already registered? <Link href="/login" className="text-brand-700">Login</Link>
        </p>
      </form>
    </main>
  );
}
