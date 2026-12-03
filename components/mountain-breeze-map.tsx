import { SESSION_HOURS, WHATSAPP_URL } from "@/lib/constants";

const GOOGLE_MAP = "https://www.google.com/maps/search/?api=1&query=Mountain+Breeze+Hotel%2C+Embu";
const MAP_EMBED = "https://maps.google.com/maps?q=Mountain+Breeze+Hotel,+Embu&t=&z=15&ie=UTF8&iwloc=&output=embed";

export function MountainBreezeMap() {
  return (
    <section id="visit" className="venue-section site-width public-section" aria-labelledby="venue-title">
      <div className="venue-info">
        <p className="public-kicker">Come to the pool</p>
        <h2 id="venue-title" className="public-heading">Mountain Breeze Hotel</h2>
        <p>Embu–Nairobi Highway, Embu, Kenya</p>
        <dl className="site-hours">
          {SESSION_HOURS.map(({ days, times }) => (
            <div key={days}>
              <dt>{days}</dt>
              <dd>{times}</dd>
            </div>
          ))}
        </dl>
        <div className="public-actions">
          <a href={GOOGLE_MAP} className="public-button public-button-dark">Get directions</a>
          <a href={WHATSAPP_URL} className="public-text-link">Ask us on WhatsApp</a>
        </div>
      </div>
      <iframe
        title="Map showing Mountain Breeze Hotel in Embu"
        src={MAP_EMBED}
        className="venue-map"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
