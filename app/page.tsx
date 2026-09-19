import Link from "next/link";
import { ArrowRight, ShieldCheck, Trophy, Waves, TimerReset, Dumbbell } from "lucide-react";
import { HomeGalleryPreview } from "@/components/home-gallery-preview";
import { MountainBreezeMap } from "@/components/mountain-breeze-map";
import { MotionItem, MotionSection } from "@/components/motion-section";
import { TestimonialsByAge } from "@/components/testimonials-by-age";
import { ParallaxHero } from "@/components/parallax-hero";
import { AnimatedStats } from "@/components/animated-stats";
import { PROGRAMS } from "@/lib/constants";
import { BILLING_CYCLE_MULTIPLIER, DAILY_RATE_KES, LEARNER_GROUPS, formatKes } from "@/lib/pricing";

const PROGRAM_META: Record<string, { level: string; color: string; popular?: boolean }> = {
  "Toddlers & Kids": { level: "Beginner", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
  "Teens": { level: "Intermediate", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" },
  "Adults": { level: "All Levels", color: "bg-teal-500/20 text-teal-300 border-teal-500/30", popular: true },
  "Competitive Training": { level: "Advanced", color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
  "Water Treading Skills": { level: "Beginner", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
};

export default function Home() {
  return (
    <div className="pb-20">
      <ParallaxHero />

      {/* Feature cards */}
      <MotionSection className="section-shell mt-16 grid gap-4 md:grid-cols-3">
        {[
          { icon: Trophy, title: "Professional Coaching", text: "Certified elite coaches with progressive, age-based curriculum." },
          { icon: ShieldCheck, title: "Safe Hotel Pool Environment", text: "Premium controlled facility with monitored session safety." },
          { icon: Waves, title: "Progress Tracking Portal", text: "Every stroke, score, and attendance record in one smart dashboard." },
        ].map((item) => (
          <MotionItem key={item.title}>
            <article className="glass-card rounded-2xl p-6">
              <item.icon className="mb-4 text-teal-300" />
              <h3 className="text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-teal-50/75">{item.text}</p>
            </article>
          </MotionItem>
        ))}
      </MotionSection>

      {/* Programs */}
      <MotionSection className="section-shell mt-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl">Programs</h2>
          <Link href="/book" className="btn-secondary text-sm">
            Book Your Slot
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {PROGRAMS.map((program) => {
            const meta = PROGRAM_META[program] ?? { level: "All Levels", color: "bg-teal-500/20 text-teal-300 border-teal-500/30" };
            return (
              <MotionItem key={program}>
                <article className="glass-card relative rounded-2xl p-6">
                  {/* Most Popular ribbon */}
                  {meta.popular && (
                    <div className="absolute -top-2.5 right-4 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-black shadow-[0_0_16px_rgba(251,191,36,0.45)]">
                      ★ Most Popular
                    </div>
                  )}
                  {/* Skill level badge */}
                  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${meta.color}`}>
                    {meta.level}
                  </span>
                  <h3 className="mt-3 text-xl">{program}</h3>
                  <p className="mt-2 text-sm text-teal-50/75">Structured milestones, technique drills, and confidence-building sessions.</p>
                  <Link href="/book" className="btn-primary mt-5 inline-flex text-sm">
                    Book Program
                  </Link>
                </article>
              </MotionItem>
            );
          })}
        </div>
      </MotionSection>

      {/* Pricing */}
      <MotionSection id="pricing" className="section-shell mt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl">Pricing</h2>
          <p className="text-sm text-teal-100/75">Per learner charges for daily, weekly, and monthly plans.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {LEARNER_GROUPS.map((group, i) => {
            const isBestValue = group === "Kids" || group === "Teens"; // highlight value plans
            return (
              <MotionItem key={group}>
                <article className={`glass-card relative rounded-2xl p-6 ${isBestValue ? "border-amber-400/40 shadow-[0_0_24px_rgba(251,191,36,0.18)]" : ""}`}>
                  {isBestValue && i === 1 && (
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-black whitespace-nowrap shadow-[0_0_16px_rgba(251,191,36,0.4)]">
                      Best Value
                    </div>
                  )}
                  <h3 className="text-xl">{group}</h3>
                  <div className="mt-4 space-y-2 text-sm">
                    {(["daily", "weekly", "monthly"] as const).map((cycle) => (
                      <div key={cycle} className="flex items-center justify-between rounded-lg border border-teal-500/20 bg-black/40 px-3 py-2">
                        <span className="capitalize text-teal-100/80">{cycle}</span>
                        <span className="font-semibold text-teal-50">{formatKes(DAILY_RATE_KES[group] * BILLING_CYCLE_MULTIPLIER[cycle])}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/book" className="btn-primary mt-5 inline-flex w-full items-center justify-center text-sm">
                    Get Started
                  </Link>
                </article>
              </MotionItem>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-teal-200/70">Weekly is calculated as daily × 7 and monthly is calculated as daily × 30.</p>
      </MotionSection>

      {/* How it works */}
      <MotionSection className="section-shell mt-20 grid gap-4 md:grid-cols-3">
        {[
          { step: "01", title: "Choose a Program", icon: Dumbbell },
          { step: "02", title: "Book a Session", icon: TimerReset },
          { step: "03", title: "Start Swimming", icon: Waves },
        ].map((item) => (
          <MotionItem key={item.step}>
            <article className="glass-card rounded-2xl p-6">
              <p className="text-xs tracking-[0.35em] text-teal-300">STEP {item.step}</p>
              <item.icon className="my-5 text-teal-200" />
              <h3 className="text-xl">{item.title}</h3>
            </article>
          </MotionItem>
        ))}
      </MotionSection>

      {/* Animated Stats */}
      <AnimatedStats />

      <MotionSection>
        <HomeGalleryPreview />
      </MotionSection>

      <MotionSection id="testimonials">
        <TestimonialsByAge />
      </MotionSection>

      {/* CTA Banner */}
      <MotionSection className="section-shell mt-20">
        <div className="rounded-3xl border border-teal-400/30 bg-black/70 px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl">Ready To Start Your Swimming Journey?</h2>
          <Link href="/book" className="btn-primary mt-8 inline-flex items-center gap-2">
            Book Your First Lesson <ArrowRight size={16} />
          </Link>
        </div>
      </MotionSection>

      <MotionSection>
        <MountainBreezeMap />
      </MotionSection>
    </div>
  );
}
