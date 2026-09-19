import { Quote, ShieldCheck } from "lucide-react";

const TESTIMONIALS_BY_AGE = [
  {
    ageGroup: "Kids (6 - 12 years)",
    note: "Parents and guardians",
    items: [
      {
        name: "Wanjiku Muthoni",
        role: "Mum to Jayden, 8",
        rating: 5,
        quote:
          "Coach alikuwa very patient na mtoto wangu. Saa hii anaingia pool akiwa confident, hakuna panic tena.",
      },
      {
        name: "Kevin Kiptoo",
        role: "Dad to Tion, 10",
        rating: 5,
        quote:
          "Program yao iko sawa kabisa. Kidogo kidogo boy wangu ameweza float na freestyle vizuri sana.",
      },
    ],
  },
  {
    ageGroup: "Teens (13 - 17 years)",
    note: "Teen learners",
    items: [
      {
        name: "Akinyi Atieno",
        role: "Form 2 student, 15",
        rating: 5,
        quote:
          "Nilikuwa na fear ya deep end but walinisaidia step by step. Saa hii naenjoy sessions na stamina imepanda.",
      },
      {
        name: "Brian Mwangi",
        role: "Form 4 student, 17",
        rating: 5,
        quote:
          "Vibes ni poa na coaches wanajua kuskiza. Timing yangu imeimprove na sasa najiamini hata kwa galas za shule.",
      },
    ],
  },
  {
    ageGroup: "Adults (18+ years)",
    note: "Adult learners",
    items: [
      {
        name: "Mercy Njeri",
        role: "Working professional, 29",
        rating: 5,
        quote:
          "Nilianza from zero kabisa. Within weeks nilikuwa naweza breathe control na laps zangu zikaanza kusonga fiti.",
      },
      {
        name: "Samuel Mutua",
        role: "Business owner, 41",
        rating: 5,
        quote:
          "Hii class imenisaidia fitness na stress pia. Instructors ni supportive na progress unaona kila wiki.",
      },
    ],
  },
] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-3.5 w-3.5 ${i < rating ? "text-amber-400" : "text-white/20"}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function AvatarInitials({ name }: { name: string }) {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 text-xs font-bold text-black shadow-[0_0_12px_rgba(20,184,166,0.5)]">
      {initials}
    </div>
  );
}

export function TestimonialsByAge() {
  return (
    <section className="mt-20">
      <div className="section-shell mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-teal-300">Testimonials</p>
        <h2 className="mt-2 text-3xl">What Our Swimmers Say</h2>
        <p className="mt-2 text-sm text-teal-100/60">Based on real feedback from our community — Embu&apos;s most trusted swim school.</p>
      </div>

      <div className="space-y-6">
        {TESTIMONIALS_BY_AGE.map((group, groupIndex) => {
          const loopedItems = [...group.items, ...group.items, ...group.items];
          const marqueeDirectionClass = groupIndex % 2 === 0 ? "" : "aura-marquee-track-reverse";

          return (
            <div key={group.ageGroup} className="space-y-3">
              <div className="section-shell flex flex-wrap items-end justify-between gap-2">
                <h3 className="text-2xl">{group.ageGroup}</h3>
                <p className="text-sm text-teal-100/70">{group.note}</p>
              </div>

              <div className="aura-marquee-shell">
                <div className={`aura-marquee-track ${marqueeDirectionClass}`.trim()}>
                  {loopedItems.map((item, itemIndex) => (
                    <article key={`${group.ageGroup}-${item.name}-${itemIndex}`} className="aura-testimonial-card teal-ring">
                      {/* Star rating */}
                      <StarRating rating={item.rating} />

                      <Quote className="mt-3 h-4 w-4 text-teal-300" />
                      <p className="mt-3 text-sm leading-relaxed text-teal-50/85">&ldquo;{item.quote}&rdquo;</p>

                      {/* Author row with avatar + verified badge */}
                      <div className="mt-4 flex items-center gap-3">
                        <AvatarInitials name={item.name} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-teal-100 truncate">{item.name}</p>
                            <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0 text-teal-400" aria-label="Verified swimmer" />
                          </div>
                          <p className="text-xs uppercase tracking-[0.16em] text-teal-200/65 truncate">{item.role}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}