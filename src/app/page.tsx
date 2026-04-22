import Link from "next/link";
import {
  Activity,
  Heart,
  Search,
  Calendar,
  Droplets,
  Bot,
  Shield,
  ArrowRight,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Hospital Search",
    desc: "Find nearby hospitals and clinics using real-time location data.",
    color: "text-teal-400",
    bg: "bg-teal-400/10",
  },
  {
    icon: Calendar,
    title: "Doctor Booking",
    desc: "Browse specialists and reserve appointment slots instantly.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Droplets,
    title: "Blood & Organ Donation",
    desc: "Seek or donate — including on behalf of a loved one.",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
  },
  {
    icon: Bot,
    title: "AI Health Assistant",
    desc: "MedSync AI triages symptoms and guides you to the right care.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    icon: Shield,
    title: "Emergency Services",
    desc: "One-tap Code Red alert contacts emergency services immediately.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: Activity,
    title: "Health Dashboard",
    desc: "Track your appointments, donations, and health history in one place.",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-400/20 flex items-center justify-center">
            <Heart className="w-4 h-4 text-teal-400" />
          </div>
          <span
            className="text-lg font-bold tracking-tight text-white"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Med<span className="text-teal-400">Sync</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-white/70 hover:text-white transition-colors px-4 py-2"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="text-sm bg-teal-400 hover:bg-teal-300 text-slate-900 font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center px-4 pt-32 pb-20 grid-bg overflow-hidden">
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

        <div
          className="relative text-center max-w-4xl mx-auto animate-fade-up"
          style={{ animationDelay: "0ms" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-400 text-xs font-medium mb-8">
            <Zap className="w-3 h-3" />
            AI-Powered Healthcare Platform
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-white mb-6"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Healthcare at the
            <br />
            <span className="text-gradient-teal">speed of trust.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Search hospitals, book specialists, manage donations, and get
            AI-guided health support — all in one seamless portal.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="flex items-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-900 font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105 glow-teal-sm"
            >
              Start for free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 border border-white/15 hover:border-teal-400/40 text-white/80 hover:text-white px-6 py-3 rounded-xl transition-all"
            >
              Sign in to portal
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="relative mt-20 grid grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden max-w-2xl w-full animate-fade-up"
          style={{ animationDelay: "200ms", opacity: 0 }}
        >
          {[
            { n: "500+", l: "Hospitals" },
            { n: "2,400+", l: "Doctors" },
            { n: "10k+", l: "Lives helped" },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-surface/80 px-6 py-5 text-center backdrop-blur"
            >
              <div
                className="text-2xl font-bold text-teal-400"
                style={{ fontFamily: "Sora, sans-serif" }}
              >
                {s.n}
              </div>
              <div className="text-xs text-white/40 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-24 max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Everything healthcare in one place
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Built for patients, donors, and families — MedSync removes the
            friction from getting the care you need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="glass rounded-2xl p-6 hover:border-teal-400/25 transition-all group animate-fade-up"
              style={{ animationDelay: `${i * 80}ms`, opacity: 0 }}
            >
              <div
                className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3
                className="text-white font-semibold mb-2"
                style={{ fontFamily: "Sora, sans-serif" }}
              >
                {f.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12 glow-teal">
          <Heart className="w-10 h-10 text-teal-400 mx-auto mb-6" />
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Ready to take control of your health?
          </h2>
          <p className="text-white/50 mb-8">
            Join thousands managing healthcare smarter with MedSync.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-900 font-bold px-8 py-4 rounded-xl transition-all hover:scale-105"
          >
            Create free account
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-white/25 text-sm">
        © 2026 MedSync. Built for healthcare, powered by AI.
      </footer>
    </main>
  );
}
