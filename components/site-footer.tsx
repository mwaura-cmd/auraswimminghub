import Link from "next/link";
import { SESSION_HOURS, WHATSAPP_URL } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="site-footer-columns">
          <div>
            <Link href="/" className="site-wordmark" aria-label="Aura Swimming Hub home">
              <strong>AURA<span>.</span></strong>
              <span>Swimming Hub</span>
            </Link>
            <p>Mountain Breeze Hotel, Embu</p>
            <a href="tel:+254741959888">0741 959 888</a>
          </div>

          <div>
            <h2>Session hours</h2>
            <dl className="site-hours">
              {SESSION_HOURS.map(({ days, times }) => (
                <div key={days}>
                  <dt>{days}</dt>
                  <dd>{times}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2>Explore</h2>
            <ul>
              <li><Link href="/programs">Programs</Link></li>
              <li><Link href="/#pricing">Pricing</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/portal">Learner portal</Link></li>
            </ul>
          </div>

          <div>
            <h2>Get in touch</h2>
            <ul>
              <li><a href={WHATSAPP_URL}>WhatsApp</a></li>
              <li><a href="https://www.tiktok.com/@auraswimminghub">TikTok</a></li>
              <li>
                <a href={WHATSAPP_URL + "?text=Hi%20Aura%20Swimming%20Hub%2C%20I%27d%20like%20to%20join%20your%20broadcast%20for%20updates%21"}>
                  Join the WhatsApp broadcast
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="site-footer-copyright">© {new Date().getFullYear()} Aura Swimming Hub</p>
      </div>
    </footer>
  );
}
