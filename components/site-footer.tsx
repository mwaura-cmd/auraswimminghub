import Link from "next/link";
import { MessageCircle, Music2, Clock, Heart } from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/254741959888",
    icon: MessageCircle,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@auraswimminghub",
    icon: Music2,
  },
] as const;

const SESSION_HOURS = [
  { days: "Mon – Fri", times: "6:00am – 8:00am · 4:00pm – 6:00pm" },
  { days: "Sat – Sun", times: "7:00am – 10:00am" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-20">
      {/* Wave SVG divider — extremely on-brand */}
      <div className="pointer-events-none -mb-1 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 40C120 10 240 60 360 40C480 20 600 70 720 50C840 30 960 65 1080 45C1200 25 1320 55 1440 35V80H0V40Z"
            fill="rgba(20,184,166,0.12)"
          />
          <path
            d="M0 55C180 25 360 72 540 52C720 32 900 68 1080 55C1260 42 1380 58 1440 50V80H0V55Z"
            fill="rgba(20,184,166,0.07)"
          />
        </svg>
      </div>

      <div className="border-t border-teal-500/20 bg-black/80 py-12 backdrop-blur-sm">
        <div className="section-shell grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-heading text-sm tracking-[0.25em] text-teal-300">AURA SWIMMING HUB</p>
            <p className="mt-3 text-sm text-teal-50/70">Mountain Breeze Hotel, Embu</p>
            <a href="tel:0741959888" className="mt-1 block text-sm text-teal-50/70 hover:text-teal-100 transition-colors">
              0741 959 888
            </a>
            {/* WhatsApp Opt-In */}
            <a
              href="https://wa.me/254741959888?text=Hi%20Aura%20Swimming%20Hub%2C%20I%27d%20like%20to%20join%20your%20broadcast%20for%20updates!"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 hover:text-emerald-200"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Join our WhatsApp broadcast
            </a>
          </div>

          {/* Session Hours */}
          <div>
            <h3 className="flex items-center gap-2 text-sm tracking-[0.2em] text-teal-200">
              <Clock className="h-3.5 w-3.5" />
              Session Hours
            </h3>
            <ul className="mt-3 space-y-2">
              {SESSION_HOURS.map((s) => (
                <li key={s.days} className="text-sm">
                  <span className="font-semibold text-teal-100">{s.days}</span>
                  <br />
                  <span className="text-teal-50/65">{s.times}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm tracking-[0.2em] text-teal-200">Connect</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${social.label}`}
                  className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs text-teal-50/85 transition hover:bg-teal-500/20 hover:text-teal-50"
                >
                  <social.icon className="h-3.5 w-3.5" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm tracking-[0.2em] text-teal-200">Quick Links</h3>
            <div className="mt-3 flex flex-col gap-1.5 text-sm">
              <Link href="/book" className="text-teal-50/70 hover:text-teal-100 transition-colors">Book a Lesson</Link>
              <Link href="/programs" className="text-teal-50/70 hover:text-teal-100 transition-colors">View Programs</Link>
              <Link href="/portal" className="text-teal-50/70 hover:text-teal-100 transition-colors">Learner Portal</Link>
              <Link href="/gallery" className="text-teal-50/70 hover:text-teal-100 transition-colors">Gallery</Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-shell mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-teal-500/15 pt-6 text-xs text-teal-200/50">
          <p>© {new Date().getFullYear()} Aura Swimming Hub. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-teal-400" aria-hidden="true" /> in Embu
          </p>
        </div>
      </div>
    </footer>
  );
}
