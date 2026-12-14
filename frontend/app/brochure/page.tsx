import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/page-hero";

export const metadata: Metadata = {
  title: "Brochures | Mangrove Hotel & Resort",
  description:
    "View or download the Mangrove Eco Resort brochure and explore project information for The Deck.",
};

export default function BrochurePage() {
  return (
    <main>
      <PageHero
        eyebrow="Project library"
        title="Project brochures & information."
        description="Explore the project pages and visual materials currently available. Contact the team to request the latest approved documents."
        image="/images/mangrove/Mangrove04.webp"
        imageAlt="Restaurant interior visualization at Mangrove Eco Resort"
        action={{ label: "Request information", href: "/contact" }}
      />
      <section className="section-pad brochure-section">
        <div className="content-width">
          <div className="section-heading">
            <p className="eyebrow eyebrow--dark">Document library</p>
            <h2>Browse project information.</h2>
          </div>
          <div className="brochure-grid">
            <article className="brochure-card">
              <div className="brochure-card__image">
                <Image
                  src="/images/mangrove/Mangrove%20Entry01.webp"
                  alt="Mangrove Eco Resort entrance visualization"
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <div className="brochure-card__copy">
                <span>KUAKATA · PATUAKHALI</span>
                <h3>Mangrove Eco Resort</h3>
                <p>Explore the project brochure and resort visualizations.</p>
                <div className="brochure-card__actions">
                  <a
                    className="button button--primary"
                    href="/Mangrove_Brochure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View brochure <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="text-link"
                    href="/Mangrove_Brochure.pdf"
                    download="Mangrove_Brochure.pdf"
                  >
                    Download PDF <span aria-hidden="true">↓</span>
                  </a>
                  <Link className="text-link" href="/mangrove-eco-resort">
                    View project details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="brochure-card">
              <div className="brochure-card__image">
                <Image
                  src="/images/the-deck/The%20deck-01.webp"
                  alt="The Deck hotel exterior visualization"
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <div className="brochure-card__copy">
                <span>COX’S BAZAR</span>
                <h3>The Deck</h3>
                <p>Project profile and available architectural views.</p>
                <Link className="text-link" href="/the-deck">
                  View project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
