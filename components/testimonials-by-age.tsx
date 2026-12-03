const TESTIMONIALS_BY_AGE = [
  {
    ageGroup: "Kids (6 - 12 years)",
    items: [
      {
        name: "Wanjiku Muthoni",
        role: "Mum to Jayden, 8",
        quote:
          "Coach alikuwa very patient na mtoto wangu. Saa hii anaingia pool akiwa confident, hakuna panic tena.",
      },
      {
        name: "Kevin Kiptoo",
        role: "Dad to Tion, 10",
        quote:
          "Program yao iko sawa kabisa. Kidogo kidogo boy wangu ameweza float na freestyle vizuri sana.",
      },
    ],
  },
  {
    ageGroup: "Teens (13 - 17 years)",
    items: [
      {
        name: "Akinyi Atieno",
        role: "Form 2 student, 15",
        quote:
          "Nilikuwa na fear ya deep end but walinisaidia step by step. Saa hii naenjoy sessions na stamina imepanda.",
      },
      {
        name: "Brian Mwangi",
        role: "Form 4 student, 17",
        quote:
          "Vibes ni poa na coaches wanajua kuskiza. Timing yangu imeimprove na sasa najiamini hata kwa galas za shule.",
      },
    ],
  },
  {
    ageGroup: "Adults (18+ years)",
    items: [
      {
        name: "Mercy Njeri",
        role: "Working professional, 29",
        quote:
          "Nilianza from zero kabisa. Within weeks nilikuwa naweza breathe control na laps zangu zikaanza kusonga fiti.",
      },
      {
        name: "Samuel Mutua",
        role: "Business owner, 41",
        quote:
          "Hii class imenisaidia fitness na stress pia. Instructors ni supportive na progress unaona kila wiki.",
      },
    ],
  },
] as const;

export function TestimonialsByAge() {
  return (
    <section id="testimonials" className="site-width public-section testimonials-section" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="public-heading">What swimmers say</h2>
      <div className="testimonial-groups">
        {TESTIMONIALS_BY_AGE.map(({ ageGroup, items }) => (
          <details key={ageGroup} className="testimonial-group" open>
            <summary>{ageGroup}</summary>
            {items.map(({ name, role, quote }) => (
              <figure key={name}>
                <blockquote>{quote}</blockquote>
                <figcaption>{name}, {role}</figcaption>
              </figure>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}
