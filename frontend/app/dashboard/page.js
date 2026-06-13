"use client";

import { useEffect, useState } from "react";
import DashboardShell from "../../components/dashboard/DashboardShell";
import StatCard from "../../components/dashboard/StatCard";
import AnalyticsChart from "../../components/dashboard/AnalyticsChart";
import { api } from "../../lib/api";
import { useAuth } from "../../components/AuthProvider";
import { AlertTriangle, CalendarCheck, Home, Users } from "lucide-react";

export default function DashboardPage() {
  const { token } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!token) return;
    const fetchDashboardData = async () => {
      try {
        const result = await api.get("/analytics/dashboard", token);
        setData(result);
      } catch (err) {
        console.error("Dashboard data load failed:", err.message);
        // Do not clear data to null to prevent "Loading analytics..." infinite flash
      }
    };
    fetchDashboardData();
  }, [token]);

  return (
    <DashboardShell
      title="Real Estate Dashboard"
      subtitle="Track listings, leads, and visit activity across your agency."
    >
      {!data ? (
        <p className="text-slate-600">Loading analytics...</p>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total Properties" value={data.stats.properties} trend="Active listings in your portfolio" color="blue" />
            <StatCard title="Total Leads" value={data.stats.leads} trend="Incoming client requests" color="emerald" />
            <StatCard title="Upcoming Visits" value={data.stats.upcomingVisits} trend="Scheduled property tours" color="amber" />
            <StatCard title="Total Views" value={data.topProperties.reduce((sum, item) => sum + Number(item.views || 0), 0)} trend="Listing visibility performance" color="violet" />
          </div>

          <div className="grid gap-4 xl:grid-cols-[1fr,320px]">
            <AnalyticsChart data={data.monthly} />
            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">Operational Snapshot</h3>
                <div className="mt-4 space-y-3 text-sm text-slate-700">
                  <p className="inline-flex items-center gap-2">
                    <Home size={15} className="text-orange-600" />
                    Listings live: <span className="font-semibold">{data.stats.properties}</span>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <Users size={15} className="text-orange-600" />
                    Leads to handle: <span className="font-semibold">{data.stats.leads}</span>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <CalendarCheck size={15} className="text-orange-600" />
                    Visits pending: <span className="font-semibold">{data.stats.upcomingVisits}</span>
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                  <AlertTriangle size={16} />
                  Follow-up Reminder
                </p>
                <p className="mt-2 text-sm text-amber-800">
                  Prioritize high-intent leads and confirm upcoming visits to improve conversion rates.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-slate-900">Top Viewed Properties</h3>
            <div className="space-y-2">
              {data.topProperties.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                  <span className="text-slate-800">{item.title}</span>
                  <span className="font-semibold text-orange-700">{item.views} views</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </DashboardShell>
  );
}
