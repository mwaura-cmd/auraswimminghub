"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { usePathname } from "next/navigation";

// Don't show on the book page itself
export function MobileBookingBar() {
  const pathname = usePathname();
  if (pathname === "/book") return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center p-4 pb-safe md:hidden">
      <Link
        href="/book"
        className="inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-base font-bold text-black shadow-[0_8px_32px_rgba(251,191,36,0.45)] transition hover:bg-amber-300 active:scale-95"
      >
        <CalendarCheck className="h-5 w-5" />
        Book a Session Now
      </Link>
    </div>
  );
}
