import Link from "next/link";
import Image from "next/image";
import SocialLinks from "./components/social-links";
import { officeContact } from "./site-content";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width site-footer__main">
        <div className="site-footer__brand">
          <Image
            src="/ml.png"
            alt="Mangrove Hotel & Resort Ltd."
            width={207}
            height={62}
            className="site-footer__logo"
          />
          <p>Coastal hospitality concepts in Bangladesh.</p>
          <SocialLinks />
        </div>
        <div className="site-footer__links">
          <span>Explore</span>
          <Link href="/about">About Mangrove</Link>
          <Link href="/projects">Our projects</Link>
          <Link href="/gallery">Project gallery</Link>
        </div>
        <div className="site-footer__links">
          <span>Opportunities</span>
          <Link href="/investment">Mangrove packages</Link>
          <Link href="/brochure">Brochure library</Link>
          <Link href="/contact">Request information</Link>
        </div>
        <div className="site-footer__location">
          <span>CORPORATE OFFICE</span>
          <address>
            {officeContact.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a className="site-footer__phone" href={officeContact.phoneHref}>
            {officeContact.phone}
          </a>
          <p className="site-footer__hours">
            {officeContact.hours}
            <br />
            {officeContact.closed}
          </p>
        </div>
      </div>
      <div className="content-width site-footer__bottom">
        <span>© Mangrove Hotel & Resort Ltd.</span>
        <span>Project details are subject to confirmation.</span>
      </div>
    </footer>
  );
}
