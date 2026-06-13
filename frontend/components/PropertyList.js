"use client";

import PropertyCard from "./PropertyCard";

export default function PropertyList({ properties, loading = false, emptyMessage = "No properties found." }) {
  if (loading) {
    return <p className="text-center text-slate-600">Loading properties...</p>;
  }

  if (!properties.length) {
    return <p className="text-center text-slate-600">{emptyMessage}</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
