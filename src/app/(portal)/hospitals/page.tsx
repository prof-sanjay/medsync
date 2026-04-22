"use client";

import { useEffect, useState } from "react";
import { Search, Building2, MapPin, Phone, Stethoscope } from "lucide-react";
import Link from "next/link";

type Hospital = {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string | null;
  imageUrl: string | null;
};

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async (q = "") => {
    setLoading(true);
    const res = await fetch(`/api/hospitals${q ? `?q=${encodeURIComponent(q)}` : ""}`);
    const data = await res.json();
    setHospitals(data);
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHospitals(query);
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <h1
          className="text-3xl font-bold text-white mb-2"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Find Hospitals
        </h1>
        <p className="text-white/40">
          Search across our network of verified hospitals and clinics.
        </p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="mb-8 animate-fade-up" style={{ animationDelay: "80ms", opacity: 0 }}>
        <div className="relative flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by hospital name or city…"
              className="w-full bg-white/5 border border-white/10 focus:border-teal-400/50 focus:outline-none rounded-xl pl-11 pr-4 py-3 text-white placeholder-white/25 text-sm transition-colors"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-3 bg-teal-400 hover:bg-teal-300 text-slate-900 font-semibold rounded-xl transition-all text-sm"
          >
            Search
          </button>
        </div>
      </form>

      {/* Google Places Note */}
      <div className="mb-6 glass rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-white/50 animate-fade-up" style={{ animationDelay: "120ms", opacity: 0 }}>
        <MapPin className="w-4 h-4 text-teal-400 shrink-0" />
        <span>
          Showing hospitals from our database. For nearby results, enable location access.
        </span>
      </div>

      {/* List */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass rounded-2xl h-48 animate-pulse" />
          ))}
        </div>
      ) : hospitals.length === 0 ? (
        <div className="text-center py-20 text-white/30">
          <Building2 className="w-10 h-10 mx-auto mb-3 opacity-40" />
          No hospitals found matching &quot;{query}&quot;
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {hospitals.map((h, i) => (
            <div
              key={h.id}
              className="glass rounded-2xl overflow-hidden hover:border-teal-400/25 transition-all group animate-fade-up"
              style={{ animationDelay: `${i * 60}ms`, opacity: 0 }}
            >
              {h.imageUrl && (
                <div className="h-36 overflow-hidden">
                  <img
                    src={h.imageUrl}
                    alt={h.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  />
                </div>
              )}
              <div className="p-5">
                <h3
                  className="text-white font-semibold text-base mb-1"
                  style={{ fontFamily: "Sora, sans-serif" }}
                >
                  {h.name}
                </h3>
                <div className="flex items-center gap-1.5 text-white/40 text-xs mb-1">
                  <MapPin className="w-3 h-3" />
                  {h.city} · {h.address}
                </div>
                {h.phone && (
                  <div className="flex items-center gap-1.5 text-white/40 text-xs mb-4">
                    <Phone className="w-3 h-3" />
                    {h.phone}
                  </div>
                )}
                <Link
                  href={`/doctors?hospitalId=${h.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-400 hover:text-teal-300 transition-colors"
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  View doctors at this hospital
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
