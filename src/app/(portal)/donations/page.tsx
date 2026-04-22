import Link from "next/link";
import { Droplets, Heart, ArrowRight, Search, PlusCircle } from "lucide-react";

export default function DonationsPage() {
  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <div className="mb-10 animate-fade-up">
        <h1
          className="text-3xl font-bold text-white mb-2"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Blood & Organ Donation
        </h1>
        <p className="text-white/40">
          Every donation matters. Choose how you&apos;d like to contribute.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 animate-fade-up" style={{ animationDelay: "80ms", opacity: 0 }}>
        {/* Seek */}
        <Link href="/donations/seek" className="group glass rounded-2xl p-8 hover:border-rose-400/30 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-rose-400/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <Search className="w-6 h-6 text-rose-400" />
          </div>
          <h2
            className="text-xl font-bold text-white mb-2"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Seek Donation
          </h2>
          <p className="text-white/40 text-sm leading-relaxed mb-5">
            Request blood or an organ — for yourself or register on behalf of a
            patient in need.
          </p>
          <span className="inline-flex items-center gap-1 text-rose-400 text-sm font-medium">
            Submit request <ArrowRight className="w-4 h-4" />
          </span>
        </Link>

        {/* Donate */}
        <Link href="/donations/donate" className="group glass rounded-2xl p-8 hover:border-teal-400/30 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-teal-400/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <Heart className="w-6 h-6 text-teal-400" />
          </div>
          <h2
            className="text-xl font-bold text-white mb-2"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Donate
          </h2>
          <p className="text-white/40 text-sm leading-relaxed mb-5">
            Register as a donor for blood or organs. You can also donate on
            behalf of a friend or family member.
          </p>
          <span className="inline-flex items-center gap-1 text-teal-400 text-sm font-medium">
            Register as donor <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      {/* Info banner */}
      <div className="mt-8 glass rounded-xl p-5 flex items-start gap-3 animate-fade-up" style={{ animationDelay: "160ms", opacity: 0 }}>
        <Droplets className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-white/70 text-sm font-medium mb-1">Did you know?</p>
          <p className="text-white/40 text-xs leading-relaxed">
            One blood donation can save up to 3 lives. Organ donation from a
            single donor can save up to 8 lives. Your contribution through
            MedSync is matched with patients in our network.
          </p>
        </div>
      </div>
    </div>
  );
}
