"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";
import { signOut } from "firebase/auth";
import { NAV_LINKS, ROLE_ROUTES } from "@/lib/constants";
import { clearDemoSession } from "@/lib/demo-auth";
import { getFirebaseAuth } from "@/lib/firebase";
import { useAuth } from "@/components/providers/auth-provider";

export function SiteNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, isDemoMode, role } = useAuth();
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const portalHref = firebaseUser && role ? ROLE_ROUTES[role] : "/login";
  const links = [...NAV_LINKS, { href: portalHref, label: "Portal" }];

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  async function handleLogout() {
    setBusy(true);
    setMenuOpen(false);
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
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav className="site-width site-nav" aria-label="Main navigation">
        <Link href="/" className="site-wordmark" onClick={() => setMenuOpen(false)} aria-label="Aura Swimming Hub home">
          <strong>AURA<span>.</span></strong>
          <span>Swimming Hub</span>
        </Link>

        <div className="site-nav-links" id="site-menu" data-open={menuOpen}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
        </div>

        <div className="site-nav-actions">
          <Link href="/book" className="public-button public-button-yellow" onClick={() => setMenuOpen(false)}>
            Book a lesson
          </Link>
          {firebaseUser && (
            <button type="button" className="site-icon-button" onClick={handleLogout} disabled={busy} aria-label="Log out" title="Log out">
              <LogOut size={20} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            ref={menuButton}
            className="site-icon-button site-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
