import Link from "next/link";
import { motion } from "framer-motion";

interface HospitalCardProps {
  id: string;
  name: string;
  address: string;
  imageUrl?: string;
}

export default function HospitalCard({ id, name, address, imageUrl }: HospitalCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-lg transition-shadow"
    >
      <img
        src={imageUrl ?? "/placeholder-hospital.png"}
        alt={name}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-white mb-1">{name}</h3>
      <p className="text-sm text-white/70 mb-3">{address}</p>
      <Link
        href={`/portal/doctors?hospitalId=${id}`}
        className="inline-block px-4 py-2 bg-blue-600/80 text-white rounded-md hover:bg-blue-500 transition-colors"
      >
        View Doctors
      </Link>
    </motion.div>
  );
}
