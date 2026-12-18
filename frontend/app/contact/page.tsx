import type { Metadata } from "next";
import InquiryForm from "../inquiry-form";
import PageHero from "../components/page-hero";
import SocialLinks from "../components/social-links";
import { officeContact } from "../site-content";

export const metadata: Metadata = {
  title: "Contact | Mangrove Hotel & Resort",
  description:
    "Request information about Mangrove Eco Resort and The Deck projects.",
};

export default function ContactPage() {
  const officeAddress = officeContact.address.join(", ");
  const mapQuery = encodeURIComponent(officeAddress);

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your interests."
        description="Tell us which project you would like to know more about. The form is a frontend preview and does not send or store your information."
        image="/images/mangrove/Mangrove05.webp"
        imageAlt="Private villa concept within a landscaped resort setting"
      />
      <section className="section-pad contact-page">
        <div className="content-width contact-page__grid">
          <div className="contact-page__copy">
            <p className="eyebrow eyebrow--dark">Project enquiries</p>
            <h2 className="editorial-heading">Choose a project to discuss.</h2>
            <p>
              Submit the preview form with your preferred project and the team
              can follow up once a verified enquiry service is connected.
            </p>
            <div className="contact-project-list">
              <div>
                <span>01</span>
                <strong>Mangrove Eco Resort</strong>
                <small>Sunrise Point, Kuakata</small>
              </div>
              <div>
                <span>02</span>
                <strong>The Deck</strong>
                <small>Cox’s Bazar</small>
              </div>
            </div>
            <section className="contact-office" aria-labelledby="office-heading">
              <p className="eyebrow eyebrow--dark">Corporate office</p>
              <h3 id="office-heading">Visit or call Mangrove.</h3>
              <address>
                {officeContact.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <div className="contact-office__map">
                <iframe
                  title="Map showing Mangrove Hotel & Resort corporate office"
                  src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                className="text-link"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <span aria-hidden="true">↗</span>
              </a>
              <a className="contact-office__phone" href={officeContact.phoneHref}>
                {officeContact.phone}
              </a>
              <p className="contact-office__hours">
                {officeContact.hours}
                <br />
                {officeContact.closed}
              </p>
              <SocialLinks />
            </section>
          </div>
          <div className="contact-page__form">
            <h3>Request project information</h3>
            <InquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
