"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Building2, CalendarCheck2, Home, LogOut, Users } from "lucide-react";
import { useAuth } from "../AuthProvider";

const links = [
  { href: "/dashboard", label: "Overview", icon: BarChart3 },
  { href: "/dashboard/properties", label: "Properties", icon: Building2 },
  { href: "/dashboard/leads", label: "Leads", icon: Users },
  { href: "/dashboard/visits", label: "Visits", icon: CalendarCheck2 }
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuth();

  return (
    <aside className="h-fit w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:w-72">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-xl bg-orange-100 p-2 text-orange-600">
          <Home size={18} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Agent</p>
          <p className="text-sm font-semibold text-slate-900">{user?.name || "Dashboard"}</p>
        </div>
      </div>
      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-orange-100 text-orange-700 ring-1 ring-orange-200"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon size={16} /> {link.label}
            </Link>
          );
        })}
      </nav>
      <button
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
        onClick={() => {
          logout();
          router.push("/login");
        }}
      >
        <LogOut size={16} /> Logout
      </button>
    </aside>
  );
}
