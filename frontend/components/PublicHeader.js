"use client";

import Link from "next/link";

export default function PublicHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
      <Link href="/" className="text-lg font-bold text-slate-900">Real Estate Agent</Link>
      <nav className="flex items-center gap-3">
        <Link href="/properties" className="btn-muted">Browse Listings</Link>
        <Link href="/login" className="btn-primary">Agent Login</Link>
      </nav>
    </header>
  );
}
