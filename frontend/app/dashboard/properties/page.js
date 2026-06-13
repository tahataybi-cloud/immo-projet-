"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardShell from "../../../components/dashboard/DashboardShell";
import { api } from "../../../lib/api";
import { imageUrl } from "../../../lib/images";
import { useAuth } from "../../../components/AuthProvider";
import { formatPriceMAD } from "../../../lib/currency";

const initialForm = {
  title: "",
  description: "",
  price: "",
  location: "",
  size: "",
  type: "house",
  status: "available",
};

export default function DashboardPropertiesPage() {
  const { token } = useAuth();
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const title = useMemo(() => (editingId ? "Edit Property" : "Add Property"), [editingId]);

  const load = async () => {
    if (!token) return;
    try {
      const data = await api.get("/properties/mine", token);
      setProperties(data);
    } catch (err) {
      setError(err.message || "Failed to load your properties.");
    }
  };

  useEffect(() => {
    load();
  }, [token]);

  const resetForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setImages([]);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setError("");
    setNotice("");
    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    images.forEach((file) => body.append("images", file));

    try {
      if (editingId) {
        await api.put(`/properties/${editingId}`, body, token, true);
        setNotice("Property updated. Changes are now visible on the website.");
      } else {
        await api.post("/properties", body, token, true);
        setNotice("Property created and published on the website.");
      }

      resetForm();
      await load();
    } catch (err) {
      setError(err.message || "Unable to save property.");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (property) => {
    setEditingId(property.id);
    setForm({
      title: property.title,
      description: property.description,
      price: String(property.price),
      location: property.location,
      size: String(property.size),
      type: property.type,
      status: property.status,
    });
    setImages([]);
  };

  const remove = async (id) => {
    setError("");
    setNotice("");
    try {
      await api.delete(`/properties/${id}`, token);
      setNotice("Property deleted.");
      await load();
    } catch (err) {
      setError(err.message || "Unable to delete property.");
    }
  };

  return (
    <DashboardShell title="Property Management">
      {notice ? <p className="card p-3 text-sm text-emerald-700">{notice}</p> : null}
      {error ? <p className="card p-3 text-sm text-red-700">{error}</p> : null}

      <form onSubmit={submit} className="card grid gap-3 p-4 md:grid-cols-2">
        <h2 className="md:col-span-2 text-lg font-semibold">{title}</h2>
        <input className="input" placeholder="Title" value={form.title} required onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="input" placeholder="Location" value={form.location} required onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input className="input" placeholder="Price" type="number" value={form.price} required onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input className="input" placeholder="Size m2" type="number" value={form.size} required onChange={(e) => setForm({ ...form, size: e.target.value })} />
        <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="villa">Villa</option>
          <option value="office">Office</option>
          <option value="studio">Studio</option>
          <option value="land">Land</option>
        </select>
        <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
        <textarea className="input md:col-span-2" rows={4} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="input md:col-span-2" type="file" multiple accept="image/*" onChange={(e) => setImages(Array.from(e.target.files || []))} />
        <div className="md:col-span-2 flex gap-3">
          <button className="btn-primary" disabled={saving}>{saving ? "Saving..." : `${editingId ? "Update" : "Create"} Property`}</button>
          {editingId ? <button type="button" className="btn-muted" onClick={resetForm}>Cancel</button> : null}
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {properties.map((property) => (
          <div className="card overflow-hidden" key={property.id}>
            <img src={imageUrl(property.images?.[0])} className="h-40 w-full object-cover" alt={property.title} />
            <div className="p-4">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold">{property.title}</h3>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{property.status}</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">{property.location}</p>
              <p className="mt-2 font-bold text-brand-700">{formatPriceMAD(property.price)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn-muted" onClick={() => startEdit(property)}>Edit</button>
                <a className="btn-primary" href={`/properties/${property.id}`} target="_blank" rel="noreferrer">View on Website</a>
                <button className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white" onClick={() => remove(property.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
