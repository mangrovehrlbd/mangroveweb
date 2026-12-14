import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/page-hero";
import ProjectPriceSchedule from "../components/project-price-schedule";
import { projectPriceSchedules, resortFacilities } from "../site-content";

export const metadata: Metadata = {
  title: "Mangrove Eco Resort | Kuakata",
  description:
    "Explore the Mangrove Eco Resort concept at Sunrise Point, Kuakata, Patuakhali.",
};

const projectImages = [
  {
    src: "/images/mangrove/Mangrove.webp",
    alt: "Mangrove resort building and pool at dusk",
  },
  {
    src: "/images/mangrove/Mangrove02.webp",
    alt: "Resort pool beside a shaded garden walkway",
  },
  {
    src: "/images/mangrove/Mangrove04.webp",
    alt: "Restaurant interior visualization",
  },
  {
    src: "/images/mangrove/Mangrove05.webp",
    alt: "Duplex villa garden visualization",
  },
];

export default function MangroveProjectPage() {
  return (
    <main>
      <PageHero
        eyebrow="Kuakata · Patuakhali"
        title="Mangrove Eco Resort"
        description="A five-star-standard resort concept at Sunrise Point, designed around coastal hospitality, landscaped spaces and a range of guest experiences."
        image="/images/mangrove/Mangrove%20Entry01.webp"
        imageAlt="Exterior visualization of Mangrove Eco Resort"
        action={{ label: "Explore investment", href: "/investment" }}
      />
      <section className="project-facts">
        <div className="content-width project-facts__grid">
          <div><strong>140</strong><span>Decimal project area</span></div>
          <div><strong>14</strong><span>Storey resort concept</span></div>
          <div><strong>191</strong><span>Hotel rooms</span></div>
          <div><strong>Duplex</strong><span>Villa concept</span></div>
        </div>
      </section>
      <section className="section-pad">
        <div className="content-width project-overview">
          <div>
            <p className="eyebrow eyebrow--dark">Project overview</p>
            <h2 className="editorial-heading">A resort shaped for Kuakata.</h2>
          </div>
          <div className="project-overview__copy">
            <p>
              The project brief describes Mangrove Eco Resort as a
              five-star-standard hotel and resort at Sunrise Point, Kuakata,
              Patuakhali. The current concept includes hotel rooms, suites and
              duplex villas.
            </p>
            <p>
              The figures on this page are drawn from the supplied project
              specification. Confirm the latest plans, facilities and
              specifications with the company.
            </p>
            <Link className="text-link" href="/contact">
              Ask about the project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="facilities-section">
        <div className="content-width">
          <div className="section-heading">
            <p className="eyebrow eyebrow--dark">Resort concept</p>
            <h2>Spaces for every kind of stay.</h2>
          </div>
          <div className="resort-facilities-grid">
            {resortFacilities.map((facility, index) => (
              <div className="resort-facility" key={facility}>
                <span>0{index + 1}</span>
                <strong>{facility}</strong>
              </div>
            ))}
          </div>
          <p className="section-footnote">
            Facilities shown are based on the supplied project brief and remain
            subject to confirmation.
          </p>
        </div>
      </section>
      <ProjectPriceSchedule
        title="Mangrove Eco Resort"
        description="Project-specific pricing for Kuakata, with booking amounts, installment count and complimentary room details."
        packages={projectPriceSchedules.mangrove}
        monthlyInstallmentNote="A monthly installment amount was not included in the Mangrove pricing details provided."
      />
      <section className="section-pad">
        <div className="content-width">
          <div className="section-heading project-gallery-heading">
            <p className="eyebrow eyebrow--dark">Visualizations</p>
            <h2>See the resort take shape.</h2>
            <Link className="text-link" href="/gallery">
              Open full gallery <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="project-image-grid">
            {projectImages.map((image) => (
              <div className="project-image" key={image.src}>
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
