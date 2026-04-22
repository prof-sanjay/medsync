"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Building2,
  Stethoscope,
  CalendarCheck,
  Droplets,
  Bot,
  User,
  LogOut,
  Heart,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/hospitals", label: "Find Hospitals", icon: Building2 },
  { href: "/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/donations", label: "Donations", icon: Droplets },
  { href: "/profile", label: "Profile", icon: User },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside className="w-64 shrink-0 min-h-screen flex flex-col border-r border-white/5 bg-surface/60 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-teal-400/20 flex items-center justify-center">
          <Heart className="w-4 h-4 text-teal-400" />
        </div>
        <span
          className="text-base font-bold text-white"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Med<span className="text-teal-400">Sync</span>
        </span>
      </div>

      {/* User pill */}
      {session?.user && (
        <div className="mx-4 mt-4 px-3 py-2.5 rounded-xl bg-white/5 border border-white/8">
          <p className="text-xs text-white/40 font-medium uppercase tracking-wider">
            {(session.user as any).role ?? "Patient"}
          </p>
          <p className="text-sm text-white font-medium truncate mt-0.5">
            {session.user.name}
          </p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                active
                  ? "bg-teal-400/15 text-teal-400 border border-teal-400/20"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Emergency button */}
      <div className="px-4 mb-4">
        <Link
          href="/emergency"
          className="flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 text-sm font-semibold hover:bg-rose-500/25 transition-all group"
        >
          <AlertTriangle className="w-4 h-4 animate-pulse" />
          Emergency
          <span className="ml-auto text-xs opacity-60">Code Red</span>
        </Link>
      </div>

      {/* AI Chat */}
      <div className="px-4 mb-3">
        <Link
          href="/dashboard#chat"
          className="flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-400 text-sm font-medium hover:bg-violet-500/25 transition-all"
        >
          <Bot className="w-4 h-4" />
          AI Assistant
        </Link>
      </div>

      {/* Sign out */}
      <div className="px-4 pb-6">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-white/30 hover:text-rose-400 hover:bg-rose-400/10 text-sm transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
