import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/page-hero";
import ProjectPriceSchedule from "../components/project-price-schedule";
import { projectPriceSchedules, theDeckGallery } from "../site-content";

export const metadata: Metadata = {
  title: "The Deck | Cox’s Bazar",
  description:
    "View architectural visualizations for The Deck coastal hospitality project in Cox’s Bazar.",
};

export default function TheDeckPage() {
  return (
    <main>
      <PageHero
        eyebrow="Cox’s Bazar · Bangladesh"
        title="The Deck"
        description="A coastal hospitality project presented through architectural views of its hotel exterior and open-air, sea-facing spaces."
        image={theDeckGallery[0].src}
        imageAlt={theDeckGallery[0].alt}
        action={{ label: "View project gallery", href: "/gallery" }}
      />
      <section className="section-pad">
        <div className="content-width project-overview">
          <div>
            <p className="eyebrow eyebrow--dark">Project profile</p>
            <h2 className="editorial-heading">A different view of the coast.</h2>
          </div>
          <div className="project-overview__copy">
            <p>
              The Deck is listed as a Cox’s Bazar project in the supplied
              project brief. Its visualizations show a contemporary hotel
              exterior and an open terrace facing the sea.
            </p>
            <p>
              This project is presented separately from Mangrove Eco Resort.
              Ownership, investment structures and specifications are
              project-specific and should be confirmed from official materials.
            </p>
            <Link className="text-link" href="/contact">
              Request project information <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <ProjectPriceSchedule
        title="The Deck · Cox’s Bazar"
        description="Project-specific pricing with the booking amount, installment plan and complimentary room duration."
        packages={projectPriceSchedules.theDeck}
      />
      <section className="facilities-section deck-gallery-section">
        <div className="content-width">
          <div className="section-heading">
            <p className="eyebrow eyebrow--dark">Architectural views</p>
            <h2>The Deck in perspective.</h2>
          </div>
          <div className="deck-image-grid">
            {theDeckGallery.map((image) => (
              <figure className="deck-image" key={image.src}>
                <div>
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                </div>
                <figcaption>{image.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="project-cta">
        <div className="content-width project-cta__inner">
          <div>
            <p className="eyebrow">The Deck · Cox’s Bazar</p>
            <h2>Looking for current project details?</h2>
          </div>
          <Link className="button button--primary" href="/contact">
            Contact the team <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
