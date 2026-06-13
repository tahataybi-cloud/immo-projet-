"use client";

export default function SearchBar({ filters, setFilters, onSearch }) {
  return (
    <div className="hero-search card p-4 md:p-5">
      <div className="grid gap-3 md:grid-cols-5">
        <input
          className="input"
          placeholder="Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        />

        <select
          className="input"
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">Property Type</option>
          <option value="apartment">Apartment</option>
          <option value="villa">Villa</option>
          <option value="office">Office</option>
          <option value="studio">Studio</option>
          <option value="house">House</option>
        </select>

        <input
          className="input"
          type="number"
          min="0"
          placeholder="Budget"
          value={filters.budget}
          onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
        />

        <select
          className="input"
          value={filters.bedrooms}
          onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
        >
          <option value="">Bedrooms</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </select>

        <button className="btn-primary" onClick={onSearch} type="button">
          Search
        </button>
      </div>
    </div>
  );
}
