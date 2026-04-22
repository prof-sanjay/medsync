"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Stethoscope, MapPin, GraduationCap, Search, Suspense } from "lucide-react";
import Link from "next/link";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  bio: string | null;
  avatarUrl: string | null;
  isAvailable: boolean;
  hospitalName: string;
  hospitalCity: string;
};

const SPECIALTIES = [
  "All",
  "Cardiologist",
  "Dentist",
  "General Physician",
  "Dermatologist",
  "Pediatrician",
  "Orthopedic Surgeon",
  "Neurologist",
  "Gynecologist",
  "Pulmonologist",
  "Endocrinologist",
];

function DoctorsContent() {
  const searchParams = useSearchParams();
  const hospitalId = searchParams.get("hospitalId");

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filtered, setFiltered] = useState<Doctor[]>([]);
  const [specialty, setSpecialty] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = hospitalId
      ? `/api/doctors?hospitalId=${hospitalId}`
      : "/api/doctors";
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setDoctors(data);
        setFiltered(data);
        setLoading(false);
      });
  }, [hospitalId]);

  useEffect(() => {
    let list = doctors;
    if (specialty !== "All") list = list.filter((d) => d.specialty === specialty);
    if (search) list = list.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.hospitalName.toLowerCase().includes(search.toLowerCase()));
    setFiltered(list);
  }, [specialty, search, doctors]);

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <div className="mb-8 animate-fade-up">
        <h1
          className="text-3xl font-bold text-white mb-2"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Our Doctors
        </h1>
        <p className="text-white/40">
          {hospitalId
            ? "Doctors at this hospital — book an available slot instantly."
            : "Browse specialists across all partner hospitals."}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-3 animate-fade-up" style={{ animationDelay: "60ms", opacity: 0 }}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or hospital…"
            className="w-full bg-white/5 border border-white/10 focus:border-teal-400/50 focus:outline-none rounded-xl pl-11 pr-4 py-3 text-white placeholder-white/25 text-sm"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              onClick={() => setSpecialty(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                specialty === s
                  ? "bg-teal-400/20 text-teal-400 border border-teal-400/30"
                  : "bg-white/5 text-white/40 hover:text-white hover:bg-white/10 border border-transparent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass rounded-2xl h-56 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-white/30">
          <Stethoscope className="w-10 h-10 mx-auto mb-3 opacity-40" />
          No doctors found.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc, i) => (
            <div
              key={doc.id}
              className="glass rounded-2xl p-5 hover:border-teal-400/25 transition-all group animate-fade-up"
              style={{ animationDelay: `${i * 50}ms`, opacity: 0 }}
            >
              <div className="flex items-start gap-3 mb-3">
                {doc.avatarUrl ? (
                  <img
                    src={doc.avatarUrl}
                    alt={doc.name}
                    className="w-12 h-12 rounded-xl object-cover bg-white/10"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-teal-400/10 flex items-center justify-center">
                    <Stethoscope className="w-5 h-5 text-teal-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3
                    className="text-white font-semibold text-sm truncate"
                    style={{ fontFamily: "Sora, sans-serif" }}
                  >
                    {doc.name}
                  </h3>
                  <span className="inline-block text-xs font-medium text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded-full mt-0.5">
                    {doc.specialty}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-white/35 text-xs mb-1">
                <GraduationCap className="w-3 h-3 shrink-0" />
                <span className="truncate">{doc.qualification}</span>
              </div>
              <div className="flex items-center gap-1 text-white/35 text-xs mb-3">
                <MapPin className="w-3 h-3 shrink-0" />
                {doc.hospitalName} · {doc.hospitalCity}
              </div>

              {doc.bio && (
                <p className="text-white/35 text-xs leading-relaxed line-clamp-2 mb-4">
                  {doc.bio}
                </p>
              )}

              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-medium flex items-center gap-1 ${
                    doc.isAvailable ? "text-green-400" : "text-white/30"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      doc.isAvailable ? "bg-green-400" : "bg-white/20"
                    }`}
                  />
                  {doc.isAvailable ? "Available" : "Unavailable"}
                </span>
                <Link
                  href={`/doctors/${doc.id}`}
                  className="text-xs font-semibold text-teal-400 hover:text-teal-300 bg-teal-400/10 hover:bg-teal-400/20 px-3 py-1.5 rounded-lg transition-all"
                >
                  Book slot →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-white/40">Loading…</div>}>
      <DoctorsContent />
    </Suspense>
  );
}
