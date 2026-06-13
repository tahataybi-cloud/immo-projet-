"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Check,
  ChevronDown,
  Facebook,
  FileCheck,
  Instagram,
  Linkedin,
  Menu,
  Phone,
  ShieldCheck,
  UserCheck,
  X
} from "lucide-react";
import { api } from "../lib/api";
import SearchBar from "../components/SearchBar";
import PropertyList from "../components/PropertyList";

const navItems = [
  { label: "Home", target: "hero" },
  { label: "Categories", target: "categories" },
  { label: "Properties", target: "properties" },
  { label: "Services", target: "services" },
  { label: "Contact", target: "contact" }
];

const categoryCards = [
  {
    title: "Apartments",
    description: "Modern apartments in prime locations.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Villas",
    description: "Luxury villas with private gardens and pools.",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Offices",
    description: "Professional office spaces for businesses.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Studios",
    description: "Affordable studios ideal for city living.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
  }
];

const serviceCards = [
  {
    title: "Property Search",
    description: "We help you find the best property.",
    icon: Building2
  },
  {
    title: "Property Listing",
    description: "Owners can list their apartments or houses.",
    icon: FileCheck
  },
  {
    title: "Legal Assistance",
    description: "Support with contracts and transactions.",
    icon: ShieldCheck
  }
];

const whyChoosePoints = [
  "Verified properties",
  "Professional agents",
  "Secure transactions",
  "Personalized service"
];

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

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(5);
  const [properties, setProperties] = useState([]);
  const [loadingProperties, setLoadingProperties] = useState(false);
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    budget: "",
    bedrooms: ""
  });

  const fetchProperties = async (currentFilters = filters) => {
    setLoadingProperties(true);

    try {
      const params = new URLSearchParams();
      if (currentFilters.location) params.set("location", currentFilters.location);
      if (currentFilters.type) params.set("type", currentFilters.type);
      if (currentFilters.budget) params.set("maxPrice", currentFilters.budget);

      const data = await api.get(`/properties?${params.toString()}`);
      const normalized = Array.isArray(data) ? data : [];
      const minBedrooms = Number(currentFilters.bedrooms || 0);
      const filteredByBedrooms = minBedrooms
        ? normalized.filter((property) => inferBedrooms(property) >= minBedrooms)
        : normalized;

      setProperties(filteredByBedrooms.slice(0, 6));
    } catch {
      setProperties([]);
    } finally {
      setLoadingProperties(false);
    }
  };

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((value) => (value >= 94 ? 94 : value + 3));
    }, 70);

    const initialize = async () => {
      await fetchProperties({ location: "", type: "", budget: "", bedrooms: "" });
      setProgress(100);
      setTimeout(() => setLoading(false), 220);
    };

    initialize();

    return () => clearInterval(progressTimer);
  }, []);

  const loadingLabel = useMemo(() => {
    if (progress < 35) return "Loading interface";
    if (progress < 70) return "Preparing property modules";
    if (progress < 100) return "Syncing listings";
    return "Ready";
  }, [progress]);

  const handleScroll = (target) => {
    const section = document.getElementById(target);
    if (!section) return;

    setMenuOpen(false);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSearch = async () => {
    await fetchProperties(filters);
    handleScroll("properties");
  };

  if (loading) {
    return (
      <div className="preloader" role="status" aria-live="polite">
        <div className="preloader__content">
          <h1 className="preloader__title">Real Estate Agent</h1>
          <div className="preloader__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="preloader__track">
            <div className="preloader__bar" style={{ width: `${progress}%` }} />
          </div>
          <p className="preloader__status">{loadingLabel}</p>
        </div>
      </div>
    );
  }

  return (
    <main>
      <header className="site-header">
        <div className="container-shell nav-shell">
          <button className="brand-logo" onClick={() => handleScroll("hero")} aria-label="Go to home section">
            Real Estate Agent
          </button>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button key={item.target} onClick={() => handleScroll(item.target)} className="nav-link">
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label="Toggle mobile menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen ? (
          <div className="mobile-nav" role="dialog" aria-label="Mobile navigation menu">
            {navItems.map((item) => (
              <button key={item.target} onClick={() => handleScroll(item.target)} className="mobile-nav__link">
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
      </header>

      <section id="hero" className="section-shell hero-section">
        <div className="container-shell">
          <h1 className="hero-title">Find Your Perfect Home</h1>
          <p className="hero-subtitle">
            Explore apartments, villas and investment properties available in your city.
          </p>

          <SearchBar filters={filters} setFilters={setFilters} onSearch={handleSearch} />

          <Link href="/properties" className="hero-scroll" style={{ width: "fit-content" }}>
            Browse Properties
            <ChevronDown size={18} />
          </Link>
        </div>
      </section>

      <section id="categories" className="section-shell">
        <div className="container-shell">
          <div className="section-head">
            <p className="eyebrow">Categories</p>
            <h2>Explore Properties by Category</h2>
          </div>
          <div className="product-grid">
            {categoryCards.map((category) => (
              <article key={category.title} className="product-card" tabIndex={0}>
                <img className="product-card__image" src={category.image} alt={category.title} loading="lazy" />
                <div className="product-card__overlay" />
                <div className="product-card__body">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="section-shell section-alt">
        <div className="container-shell">
          <div className="section-head">
            <p className="eyebrow">Properties</p>
            <h2>Featured Properties</h2>
          </div>

          <PropertyList
            properties={properties}
            loading={loadingProperties}
            emptyMessage="No properties match your filters."
          />
        </div>
      </section>

      <section id="services" className="section-shell">
        <div className="container-shell">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Our Real Estate Services</h2>
          </div>
          <div className="service-grid">
            {serviceCards.map(({ title, description, icon: Icon }) => (
              <article key={title} className="service-card">
                <div className="service-card__icon" aria-hidden="true">
                  <Icon size={30} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell section-alt">
        <div className="container-shell">
          <div className="section-head">
            <p className="eyebrow">Why Us</p>
            <h2>Why Choose Our Agency</h2>
          </div>
          <div className="card p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              {whyChoosePoints.map((point) => (
                <p key={point} className="flex items-center gap-2 text-base text-slate-700">
                  <Check size={18} className="text-orange-500" />
                  {point}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell">
        <div className="container-shell contact-grid">
          <aside className="contact-panel">
            <p className="eyebrow">Contact</p>
            <h2>Let us help you find your next property.</h2>
            <p>
              Share your criteria and our team will prepare a tailored shortlist based on your budget and goals.
            </p>
            <div className="contact-items">
              <p>
                <Phone size={18} />
                +212 6 00 00 00 00
              </p>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex w-fit items-center gap-2"
              >
                <UserCheck size={16} />
                Contact via WhatsApp
              </a>
            </div>
          </aside>

          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" name="fullName" type="text" placeholder="Your name" required />

            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />

            <label htmlFor="phone">Phone Number</label>
            <input id="phone" name="phone" type="tel" placeholder="+212 ..." required />

            <label htmlFor="propertyType">Property Type</label>
            <select id="propertyType" name="propertyType" defaultValue="">
              <option value="" disabled>
                Select property type
              </option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="office">Office</option>
              <option value="studio">Studio</option>
            </select>

            <label htmlFor="budget">Budget</label>
            <input id="budget" name="budget" type="number" min="0" placeholder="Your budget" />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} placeholder="Tell us what you are looking for" />

            <button type="submit">Send Request</button>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container-shell footer-grid">
          <section>
            <h3 className="brand-logo">Real Estate Agent</h3>
            <p>Modern real estate platform for buyers, investors, and property owners.</p>
            <div className="social-links">
              <Link href="#" aria-label="Instagram">
                <Instagram size={16} />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Facebook size={16} />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin size={16} />
              </Link>
            </div>
          </section>

          <section>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/properties">Browse Listings</Link>
              </li>
              <li>
                <Link href="/register">Register</Link>
              </li>
              <li>
                <Link href="/login">Login</Link>
              </li>
            </ul>
          </section>

          <section>
            <h4>Agency</h4>
            <ul>
              <li>Property Search</li>
              <li>Property Listing</li>
              <li>Legal Assistance</li>
            </ul>
          </section>

          <section>
            <h4>Contact</h4>
            <ul>
              <li>+212 6 00 00 00 00</li>
              <li>contact@formahome-immo.com</li>
              <li>Casablanca, Morocco</li>
            </ul>
          </section>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Real Estate Agent. All rights reserved.</p>
      </footer>
    </main>
  );
}
