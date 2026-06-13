"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CalendarDays, MessageCircle } from "lucide-react";
import PublicHeader from "../../../../components/PublicHeader";
import { api } from "../../../../lib/api";
import { imageUrl } from "../../../../lib/images";
import { formatPriceMAD } from "../../../../lib/currency";

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [lead, setLead] = useState({ name: "", email: "", phone: "", message: "" });
  const [visit, setVisit] = useState({ clientName: "", clientEmail: "", date: "", time: "" });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    api.get(`/properties/${id}`).then(setProperty);
  }, [id]);

  const submitLead = async (e) => {
    e.preventDefault();
    await api.post("/leads", { ...lead, propertyId: id });
    setNotice("Request sent successfully.");
    setLead({ name: "", email: "", phone: "", message: "" });
  };

  const submitVisit = async (e) => {
    e.preventDefault();
    await api.post("/visits", { ...visit, propertyId: id });
    setNotice("Visit scheduled successfully.");
    setVisit({ clientName: "", clientEmail: "", date: "", time: "" });
  };

  if (!property) return <main className="p-8">Loading...</main>;

  return (
    <main className="min-h-screen pb-20">
      <PublicHeader />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <img src={imageUrl(property.images?.[0])} alt={property.title} className="h-96 w-full rounded-2xl object-cover" />
          <div className="card mt-4 p-5">
            <h1 className="text-2xl font-bold">{property.title}</h1>
            <p className="mt-1 text-slate-500">{property.location}</p>
            <p className="mt-4 text-slate-700">{property.description}</p>
            <div className="mt-4 flex gap-4 text-sm">
              <span>Type: {property.type}</span>
              <span>Size: {property.size} m2</span>
              <span>Status: {property.status}</span>
            </div>
            <p className="mt-4 text-2xl font-bold text-brand-700">{formatPriceMAD(property.price)}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="#visit" className="btn-primary inline-flex items-center gap-2">
                <CalendarDays size={16} />
                Schedule Visit
              </Link>
              <a
                href={`https://wa.me/212600000000?text=${encodeURIComponent(`Hi, I am interested in ${property.title}`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-muted inline-flex items-center gap-2"
              >
                <MessageCircle size={16} />
                WhatsApp Contact
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {notice ? <p className="card p-3 text-sm text-emerald-700">{notice}</p> : null}

          <form onSubmit={submitLead} className="card space-y-3 p-4">
            <h3 className="text-lg font-semibold">Contact Agent</h3>
            <input className="input" placeholder="Name" required value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
            <input className="input" placeholder="Email" type="email" required value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
            <input className="input" placeholder="Phone" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} />
            <textarea className="input" placeholder="Message" rows={3} value={lead.message} onChange={(e) => setLead({ ...lead, message: e.target.value })} />
            <button className="btn-primary w-full">Send Request</button>
          </form>

          <form id="visit" onSubmit={submitVisit} className="card space-y-3 p-4">
            <h3 className="text-lg font-semibold">Schedule Visit</h3>
            <input className="input" placeholder="Client Name" required value={visit.clientName} onChange={(e) => setVisit({ ...visit, clientName: e.target.value })} />
            <input className="input" placeholder="Client Email" type="email" value={visit.clientEmail} onChange={(e) => setVisit({ ...visit, clientEmail: e.target.value })} />
            <input className="input" type="date" required value={visit.date} onChange={(e) => setVisit({ ...visit, date: e.target.value })} />
            <input className="input" type="time" required value={visit.time} onChange={(e) => setVisit({ ...visit, time: e.target.value })} />
            <button className="btn-primary w-full">Schedule Visit</button>
          </form>
        </div>
      </section>
    </main>
  );
}
