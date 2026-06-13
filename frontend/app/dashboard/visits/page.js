"use client";

import { useEffect, useState } from "react";
import DashboardShell from "../../../components/dashboard/DashboardShell";
import { api } from "../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";

export default function VisitsPage() {
  const { token } = useAuth();
  const [visits, setVisits] = useState([]);

  const load = async () => {
    if (!token) return;
    const data = await api.get("/visits", token);
    setVisits(data);
  };

  useEffect(() => {
    load();
  }, [token]);

  const updateStatus = async (id, status) => {
    await api.patch(`/visits/${id}`, { status }, token);
    await load();
  };

  return (
    <DashboardShell title="Visit Requests">
      <div className="grid gap-3">
        {visits.map((visit) => (
          <div key={visit.id} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{visit.client_name} - {visit.property_title}</p>
                <p className="text-sm text-slate-500">{visit.date} at {visit.time}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">{visit.status}</span>
                <button className="btn-muted" onClick={() => updateStatus(visit.id, "accepted")}>Accept</button>
                <button className="btn-muted" onClick={() => updateStatus(visit.id, "rejected")}>Reject</button>
                <button className="btn-primary" onClick={() => updateStatus(visit.id, "scheduled")}>Schedule</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
