"use client";

import { useEffect, useState } from "react";
import DashboardShell from "../../../components/dashboard/DashboardShell";
import { api } from "../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";

export default function LeadsPage() {
  const { token } = useAuth();
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    if (!token) return;
    api.get("/leads", token).then(setLeads);
  }, [token]);

  return (
    <DashboardShell title="Client Leads">
      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Property</th>
              <th className="p-3">Message</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t border-slate-100">
                <td className="p-3 font-medium">{lead.name}</td>
                <td className="p-3">{lead.email}</td>
                <td className="p-3">{lead.phone || "-"}</td>
                <td className="p-3">{lead.property_title}</td>
                <td className="p-3 text-slate-600">{lead.message || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
