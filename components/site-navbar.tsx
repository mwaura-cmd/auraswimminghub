"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, MoreVertical, X, CalendarCheck } from "lucide-react";
import { signOut } from "firebase/auth";
import { NAV_LINKS } from "@/lib/constants";
import { clearDemoSession } from "@/lib/demo-auth";
import { getFirebaseAuth } from "@/lib/firebase";
import { useAuth } from "@/components/providers/auth-provider";
import { cn } from "@/lib/utils";

export function SiteNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, isDemoMode } = useAuth();
  const [busy, setBusy] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll-aware shrink
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    setBusy(true);
    setIsMobileMenuOpen(false);

    try {
      const firebaseAuth = getFirebaseAuth();
      if (isDemoMode) {
        clearDemoSession();
      } else if (firebaseAuth) {
        await signOut(firebaseAuth);
      }

      router.push("/login");
    } finally {
      setBusy(false);
    }
  };

  const visibleLinks = firebaseUser
    ? NAV_LINKS.filter((item) => item.href !== "/login" && item.href !== "/book")
    : NAV_LINKS.filter((item) => item.href !== "/book");

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b border-teal-500/20 bg-black/70 backdrop-blur-xl transition-all duration-300",
        scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.4)]" : ""
      )}
    >
      <nav
        className={cn(
          "section-shell flex items-center justify-between gap-4 relative transition-all duration-300",
          scrolled ? "h-14" : "h-20"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 font-heading text-sm font-bold tracking-[0.3em] text-teal-100 md:text-base"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image
            src="/brand-logo.png"
            alt="Aura Swimming Hub logo"
            width={34}
            height={34}
            className="h-8 w-8 rounded-md object-cover ring-1 ring-teal-500/30 transition-all duration-300 group-hover:ring-teal-400/70 group-hover:shadow-[0_0_16px_rgba(20,184,166,0.55)]"
            priority
          />
          <span className="transition-colors duration-200 group-hover:text-teal-300">AURA SWIMMING HUB</span>
        </Link>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Book Now — always visible on mobile */}
          <Link
            href="/book"
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-300 hover:shadow-[0_0_16px_rgba(251,191,36,0.5)]"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Book Now
          </Link>
          {firebaseUser && (
            <button
              type="button"
              onClick={handleLogout}
              disabled={busy}
              className="inline-flex items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/10 p-2 text-teal-100 transition hover:bg-teal-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/10 p-2 text-teal-100 transition hover:bg-teal-500/20"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <MoreVertical className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {visibleLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition font-medium group",
                pathname === item.href
                  ? "bg-teal-500/25 text-teal-100 teal-ring"
                  : "text-teal-50/75 hover:bg-teal-500/15 hover:text-teal-50",
                item.href === "/login" && "bg-teal-500/20 text-teal-50 hover:bg-teal-400/30"
              )}
            >
              {item.label}
              {/* Active sliding underline */}
              <span
                className={cn(
                  "absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full bg-teal-400 transition-all duration-300 origin-left",
                  pathname === item.href ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"
                )}
              />
            </Link>
          ))}

          {/* Book Now pill CTA — always visible */}
          <Link
            href="/book"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,0.5)] active:scale-95"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Now
          </Link>

          {firebaseUser && (
            <button
              type="button"
              onClick={handleLogout}
              disabled={busy}
              className="ml-1 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm text-teal-100 transition hover:bg-teal-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="h-4 w-4" />
              <span>{busy ? "Logging out..." : "Logout"}</span>
            </button>
          )}
        </div>

        {/* Mobile Dropdown Menu — slides in from top with animation */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 border-b border-teal-500/20 bg-black/95 p-4 shadow-2xl backdrop-blur-xl md:hidden flex flex-col gap-2 animate-[slideDown_200ms_ease_both]">
            {visibleLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-base text-center transition font-medium",
                  pathname === item.href
                    ? "bg-teal-500/25 text-teal-100"
                    : "text-teal-50/75 hover:bg-teal-500/15 hover:text-teal-50",
                  item.href === "/login" && "bg-teal-500/20 text-teal-50 mt-2"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
