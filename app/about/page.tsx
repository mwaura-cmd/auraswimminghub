import type { Metadata } from "next";
import Link from "next/link";
import { MountainBreezeMap } from "@/components/mountain-breeze-map";

export const metadata: Metadata = {
  title: "About & Directions",
  description: "Find Aura Swimming Hub at the Mountain Breeze Hotel pool in Embu and see when lessons run.",
};

export default function AboutPage() {
  return (
    <div className="public-page">
      <section className="site-width public-section public-section-ruled">
        <header className="public-page-intro">
          <p className="public-kicker">About Aura</p>
          <h1 className="public-heading public-heading-large">A swim school in Embu</h1>
          <p>
            We teach children, teens, and adults at the Mountain Breeze Hotel pool. Our lessons build water confidence,
            from learning to float and breathe through to refining strokes and race technique.
          </p>
          <Link href="/programs" className="public-button public-button-dark">See our programs</Link>
        </header>
      </section>
      <MountainBreezeMap />
    </div>
  );
}
