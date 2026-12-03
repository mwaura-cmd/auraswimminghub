import Image from "next/image";
import Link from "next/link";
import { MountainBreezeMap } from "@/components/mountain-breeze-map";
import { ProgramList } from "@/components/program-list";
import { TestimonialsByAge } from "@/components/testimonials-by-age";
import { WHATSAPP_URL } from "@/lib/constants";
import { BILLING_CYCLES, BILLING_CYCLE_LABEL, computeAmountKes, LEARNER_GROUPS } from "@/lib/pricing";

export default function Home() {
  return (
    <div className="public-page">
      <section className="hero site-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="public-kicker">Swimming lessons in Embu</p>
          <h1 id="hero-title">Find your<br />stroke<span>.</span></h1>
          <p className="hero-description">
            From your first float to your next race. Swimming lessons for kids, teens, and adults at the Mountain Breeze Hotel pool.
          </p>
          <div className="public-actions">
            <Link href="/book" className="public-button public-button-dark">Book a lesson</Link>
            <Link href="#programs" className="public-text-link">Explore programs</Link>
          </div>
        </div>
        <div className="hero-media">
          <Image
            src="/aura-freestyle.webp"
            alt="Illustration of a freestyle swimmer in a yellow cap"
            fill
            priority
            sizes="(min-width: 80rem) 720px, (min-width: 54rem) 57vw, 100vw"
          />
        </div>
      </section>

      <div className="site-width hero-links">
        <Link href="#visit">Pool hours &amp; directions</Link>
        <a href={WHATSAPP_URL}>Questions? WhatsApp us</a>
      </div>

      <section id="programs" className="site-width public-section section-split" aria-labelledby="programs-title">
        <header>
          <h2 id="programs-title" className="public-heading">Pick your lane.</h2>
          <p className="public-section-description">Choose the lessons that match your age, confidence, and goals.</p>
        </header>
        <ProgramList />
      </section>

      <section id="pricing" className="pricing-section" aria-labelledby="pricing-title">
        <div className="site-width public-section section-split">
          <header>
            <h2 id="pricing-title" className="public-heading">Lesson prices</h2>
            <p className="public-section-description">Prices per learner in Kenyan shillings.</p>
          </header>
          <div>
            <table className="price-table" aria-labelledby="pricing-title">
              <thead>
                <tr>
                  <th scope="col">Learner</th>
                  {BILLING_CYCLES.map((cycle) => <th key={cycle} scope="col">{BILLING_CYCLE_LABEL[cycle]}</th>)}
                </tr>
              </thead>
              <tbody>
                {LEARNER_GROUPS.map((group) => (
                  <tr key={group}>
                    <th scope="row">
                      <Link href={{ pathname: "/book", query: { group } }} aria-label={`Book lessons for ${group.toLowerCase()}`}>{group}</Link>
                    </th>
                    {BILLING_CYCLES.map((cycle) => <td key={cycle}>{computeAmountKes(group, cycle).toLocaleString("en-KE")}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <MountainBreezeMap />
      <TestimonialsByAge />

      <section className="gallery-band">
        <div className="site-width gallery-band-content">
          <h2>See Aura in the water.</h2>
          <Link href="/gallery" className="public-button public-button-dark">Visit the gallery</Link>
        </div>
      </section>
    </div>
  );
}
