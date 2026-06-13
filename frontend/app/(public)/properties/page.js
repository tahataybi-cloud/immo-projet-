"use client";

import { useEffect, useState } from "react";
import PublicHeader from "../../../components/PublicHeader";
import { api } from "../../../lib/api";
import SearchBar from "../../../components/SearchBar";
import PropertyList from "../../../components/PropertyList";

const bedroomFallbackByType = {
  apartment: 3,
  villa: 4,
  office: 0,
  studio: 1,
  house: 3,
  land: 0
};

const inferBedrooms = (property) => {
  if (Number.isFinite(Number(property?.bedrooms))) return Number(property.bedrooms);
  return bedroomFallbackByType[String(property?.type || "").toLowerCase()] ?? 2;
};

export default function PropertiesPage() {
  const [filters, setFilters] = useState({ location: "", type: "", budget: "", bedrooms: "" });
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async (currentFilters = filters) => {
    setLoading(true);

    const params = new URLSearchParams();
    if (currentFilters.location) params.set("location", currentFilters.location);
    if (currentFilters.type) params.set("type", currentFilters.type);
    if (currentFilters.budget) params.set("maxPrice", currentFilters.budget);

    const data = await api.get(`/properties?${params.toString()}`);
    const normalized = Array.isArray(data) ? data : [];
    const minBedrooms = Number(currentFilters.bedrooms || 0);

    const filtered = minBedrooms
      ? normalized.filter((property) => inferBedrooms(property) >= minBedrooms)
      : normalized;

    setProperties(filtered);
    setLoading(false);
  };

  useEffect(() => {
    fetchProperties({ location: "", type: "", budget: "", bedrooms: "" });
  }, []);

  return (
    <main className="min-h-screen pb-16">
      <PublicHeader />
      <section className="mx-auto max-w-6xl px-4">
        <div className="mb-6">
          <SearchBar filters={filters} setFilters={setFilters} onSearch={() => fetchProperties(filters)} />
        </div>

        <PropertyList properties={properties} loading={loading} emptyMessage="No listings found for these filters." />
      </section>
    </main>
  );
}
