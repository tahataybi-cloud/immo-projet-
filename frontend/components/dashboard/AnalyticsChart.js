"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function AnalyticsChart({ data }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-1 text-lg font-semibold text-slate-900">Leads & Visits Trend</h3>
      <p className="mb-4 text-sm text-slate-600">Monthly evolution of client demand and scheduled visits.</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="leadColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2c3e50" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2c3e50" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="visitColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e67e22" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#e67e22" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: 14,
                border: "1px solid #e2e8f0",
                backgroundColor: "#ffffff",
                color: "#334155"
              }}
            />
            <Area type="monotone" dataKey="leads" stroke="#2c3e50" fillOpacity={1} fill="url(#leadColor)" strokeWidth={2} />
            <Area type="monotone" dataKey="visits" stroke="#e67e22" fillOpacity={1} fill="url(#visitColor)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
