import Link from "next/link";
import { Heart } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid-bg flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-teal-400/6 blur-3xl rounded-full pointer-events-none" />

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-9 h-9 rounded-xl bg-teal-400/20 flex items-center justify-center">
          <Heart className="w-5 h-5 text-teal-400" />
        </div>
        <span
          className="text-xl font-bold text-white"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Med<span className="text-teal-400">Sync</span>
        </span>
      </Link>

      {children}
    </div>
  );
}
