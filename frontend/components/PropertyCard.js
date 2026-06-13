"use client";

import Link from "next/link";
import { Bath, BedDouble, MapPin, Ruler, CalendarCheck } from "lucide-react";
import { imageUrl } from "../lib/images";
import { formatPriceMAD } from "../lib/currency";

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

const inferBathrooms = (property, bedrooms) => {
  if (Number.isFinite(Number(property?.bathrooms))) return Number(property.bathrooms);
  if (bedrooms <= 0) return 1;
  return Math.max(1, Math.ceil(bedrooms / 2));
};

export default function PropertyCard({ property }) {
  const bedrooms = inferBedrooms(property);
  const bathrooms = inferBathrooms(property, bedrooms);
  const city = property?.location?.split(",")?.[0]?.trim() || property?.location || "Unknown city";

  return (
    <article className="card overflow-hidden">
      <img
        src={imageUrl(property?.images?.[0])}
        alt={property?.title || "Property"}
        className="h-52 w-full object-cover transition duration-500 hover:scale-105"
      />
      <div className="space-y-3 p-4">
        <h3 className="text-lg font-semibold text-slate-900">{property?.title || "Property"} - {city}</h3>
        <p className="text-sm text-slate-600">
          <Ruler size={15} className="mr-1 inline" />
          {Number(property?.size || 0)} m²
          <span className="mx-2">•</span>
          <BedDouble size={15} className="mr-1 inline" />
          {bedrooms} Bedrooms
          <span className="mx-2">•</span>
          <Bath size={15} className="mr-1 inline" />
          {bathrooms} Bathrooms
        </p>
        <p className="text-xl font-bold text-orange-600">{formatPriceMAD(property?.price)}</p>

        <div className="flex flex-wrap gap-2">
          <Link href={`/properties/${property?.id}`} className="btn-primary inline-flex items-center gap-2">
            <MapPin size={16} />
            View Details
          </Link>
          <Link href={`/properties/${property?.id}#visit`} className="btn-muted inline-flex items-center gap-2">
            <CalendarCheck size={16} />
            Schedule Visit
          </Link>
        </div>
      </div>
    </article>
  );
}
