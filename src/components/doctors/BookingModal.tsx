"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "@/components/ui/sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";

interface Slot {
  id: string;
  slotDate: string;
  slotTime: string;
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [doctor, setDoctor] = useState<{ id: string; name: string } | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // listen for custom event from DoctorCard
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setDoctor({ id: e.detail.doctorId, name: e.detail.doctorName });
      setOpen(true);
    };
    window.addEventListener("open-booking-modal", handler as EventListener);
    return () => window.removeEventListener("open-booking-modal", handler as EventListener);
  }, []);

  const { data: slots = [], isLoading } = useQuery<Slot[]>(
    ["slots", doctor?.id],
    async () => {
      const res = await fetch(`/api/appointments?doctorId=${doctor?.id}`);
      if (!res.ok) throw new Error("Failed to load slots");
      return await res.json();
    },
    { enabled: !!doctor }
  );

  const queryClient = useQueryClient();
  const book = useMutation(
    async (slotId: string) => {
      const res = await fetch(`/api/appointments/${slotId}`, { method: "PATCH" });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Booking failed");
      }
      return await res.json();
    },
    {
      onSuccess: () => {
        toast.success("Appointment booked!");
        queryClient.invalidateQueries(["slots", doctor?.id]);
        setOpen(false);
      },
      onError: (err: Error) => toast.error(err.message),
    }
  );

  return (
    <>{/* Portal layout will mount this modal at root level */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 w-full max-w-md text-white">
            <h2 className="text-lg font-semibold mb-4">
              Book with {doctor?.name}
            </h2>
            {isLoading ? (
              <p className="text-white/70">Loading slots…</p>
            ) : slots.length === 0 ? (
              <p className="text-white/70">No available slots.</p>
            ) : (
              <ul className="space-y-2 max-h-64 overflow-y-auto mb-4">
                {slots.map((s) => (
                  <li
                    key={s.id}
                    className={`p-2 rounded cursor-pointer ${selectedSlot === s.id ? "bg-blue-600/70" : "bg-white/10"}`}
                    onClick={() => setSelectedSlot(s.id)}
                  >
                    {format(new Date(s.slotDate), "PPP")} – {s.slotTime}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="px-3 py-1 rounded bg-gray-600/70 hover:bg-gray-500 transition"
              >
                Cancel
              </button>
              <button
                disabled={!selectedSlot}
                onClick={() => book.mutate(selectedSlot)}
                className="px-3 py-1 rounded bg-blue-600/80 hover:bg-blue-500 disabled:opacity-50"
              >
                {book.isLoading ? "Booking…" : "Confirm"}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
