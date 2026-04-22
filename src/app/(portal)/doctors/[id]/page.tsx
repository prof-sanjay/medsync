"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import {
  Calendar,
  Clock,
  MapPin,
  GraduationCap,
  Stethoscope,
  CheckCircle,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  bio: string | null;
  avatarUrl: string | null;
  hospitalName: string;
  hospitalCity: string;
};

type Slot = {
  id: string;
  slotDate: string;
  slotTime: string;
  status: "available" | "booked";
};

type GroupedSlots = Record<string, Slot[]>;

export default function DoctorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [slots, setSlots] = useState<GroupedSlots>({});
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState<string | null>(null);
  const [booked, setBooked] = useState<Set<string>>(new Set());

  useEffect(() => {
    Promise.all([
      fetch(`/api/doctors`).then((r) => r.json()),
      fetch(`/api/appointments?doctorId=${id}`).then((r) => r.json()),
    ]).then(([doctors, rawSlots]) => {
      const doc = (doctors as Doctor[]).find((d) => d.id === id);
      setDoctor(doc ?? null);

      const grouped: GroupedSlots = {};
      (rawSlots as Slot[]).forEach((s) => {
        if (!grouped[s.slotDate]) grouped[s.slotDate] = [];
        grouped[s.slotDate].push(s);
      });
      setSlots(grouped);
      setLoading(false);
    });
  }, [id]);

  const bookSlot = async (slotId: string) => {
    setBooking(slotId);
    const res = await fetch(`/api/appointments/${slotId}`, {
      method: "PATCH",
    });
    setBooking(null);

    if (res.ok) {
      setBooked((prev) => new Set([...prev, slotId]));
      toast.success("Appointment booked successfully!");
    } else {
      const data = await res.json();
      toast.error(data.error ?? "Booking failed.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-6 h-6 animate-spin text-teal-400" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="p-10 text-center text-white/40">Doctor not found.</div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <Link
        href="/doctors"
        className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-teal-400 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to doctors
      </Link>

      {/* Doctor card */}
      <div className="glass rounded-2xl p-6 mb-8 animate-fade-up">
        <div className="flex items-start gap-5">
          {doctor.avatarUrl ? (
            <img
              src={doctor.avatarUrl}
              alt={doctor.name}
              className="w-20 h-20 rounded-2xl object-cover bg-white/10"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-teal-400/10 flex items-center justify-center">
              <Stethoscope className="w-8 h-8 text-teal-400" />
            </div>
          )}
          <div className="flex-1">
            <h1
              className="text-2xl font-bold text-white mb-1"
              style={{ fontFamily: "Sora, sans-serif" }}
            >
              {doctor.name}
            </h1>
            <span className="inline-block text-sm font-medium text-teal-400 bg-teal-400/10 px-3 py-1 rounded-full mb-3">
              {doctor.specialty}
            </span>
            <div className="flex flex-wrap gap-4 text-sm text-white/40">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                {doctor.qualification}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {doctor.hospitalName}, {doctor.hospitalCity}
              </div>
            </div>
          </div>
        </div>
        {doctor.bio && (
          <p className="mt-4 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
            {doctor.bio}
          </p>
        )}
      </div>

      {/* Slots */}
      <div className="animate-fade-up" style={{ animationDelay: "100ms", opacity: 0 }}>
        <h2
          className="text-lg font-bold text-white mb-4 flex items-center gap-2"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          <Calendar className="w-5 h-5 text-teal-400" />
          Available Slots — Next 7 Days
        </h2>

        {Object.keys(slots).length === 0 ? (
          <div className="glass rounded-xl p-8 text-center text-white/30">
            No slots available at the moment.
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(slots).map(([date, daySlots]) => (
              <div key={date} className="glass rounded-2xl p-5">
                <p
                  className="text-sm font-semibold text-white/60 mb-3"
                  style={{ fontFamily: "Sora, sans-serif" }}
                >
                  {formatDate(date)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {daySlots.map((slot) => {
                    const isBooked = booked.has(slot.id);
                    const isBusy = booking === slot.id;
                    return (
                      <button
                        key={slot.id}
                        onClick={() => !isBooked && bookSlot(slot.id)}
                        disabled={isBooked || isBusy}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          isBooked
                            ? "bg-green-400/15 text-green-400 border border-green-400/25 cursor-default"
                            : "bg-white/5 border border-white/10 text-white/70 hover:bg-teal-400/15 hover:border-teal-400/30 hover:text-teal-400"
                        }`}
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : isBooked ? (
                          <CheckCircle className="w-3.5 h-3.5" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        {slot.slotTime}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
