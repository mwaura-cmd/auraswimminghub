import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/booking-flow";
import { WHATSAPP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Swimming Lesson",
  description: "Book a swimming lesson with Aura at Mountain Breeze Hotel in Embu.",
};

export default function BookPage() {
  return (
    <div className="public-page">
      <section className="site-width public-section public-book-layout">
        <header className="public-page-intro">
          <p className="public-kicker">Mountain Breeze Hotel · Embu</p>
          <h1 className="public-heading public-heading-large">Book a lesson.</h1>
          <p>Pick your program and preferred time, then review the price before paying.</p>
          <a href={WHATSAPP_URL} className="public-text-link">Questions? WhatsApp us</a>
        </header>
        <Suspense fallback={<p aria-live="polite">Loading booking form…</p>}>
          <BookingFlow />
        </Suspense>
      </section>
    </div>
  );
}
