import { motion } from "framer-motion";
import Link from "next/link";

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  avatarUrl?: string;
  hospitalName: string;
}

export default function DoctorCard({ id, name, specialty, avatarUrl, hospitalName }: DoctorCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-lg"
    >
      <img
        src={avatarUrl ?? "/placeholder-doctor.png"}
        alt={name}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-white mb-1">{name}</h3>
      <p className="text-sm text-white/70 mb-1">{specialty}</p>
      <p className="text-xs text-white/50 mb-3">{hospitalName}</p>
      <button
        className="w-full px-4 py-2 bg-blue-600/80 text-white rounded-md hover:bg-blue-500 transition-colors"
        onClick={() => {
          // Dispatch custom event to open booking modal
          const event = new CustomEvent("open-booking-modal", { detail: { doctorId: id, doctorName: name } });
          window.dispatchEvent(event);
        }}
      >
        Book Now
      </button>
    </motion.div>
  );
}
