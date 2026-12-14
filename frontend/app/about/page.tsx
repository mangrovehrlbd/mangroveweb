import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/page-hero";

export const metadata: Metadata = {
  title: "About | Mangrove Hotel & Resort",
  description:
    "Learn about Mangrove Hotel & Resort’s hospitality and development vision in Bangladesh.",
};

const principles = [
  {
    number: "01",
    title: "Place-led design",
    copy: "Project concepts are presented in conversation with their coastal settings, landscapes and surrounding communities.",
  },
  {
    number: "02",
    title: "Hospitality at the centre",
    copy: "Guest spaces, gathering places and moments of rest inform the way each destination is imagined.",
  },
  {
    number: "03",
    title: "Clear project information",
    copy: "Project details and investment terms should be confirmed from current company materials before decisions are made.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Mangrove"
        title="A thoughtful approach to coastal hospitality."
        description="Mangrove Hotel & Resort presents hospitality and property concepts shaped around place, architecture and the experience of staying well."
        image="/images/mangrove/Mangrove%20Entry01.webp"
        imageAlt="Mangrove Eco Resort entrance and architectural visualization"
        action={{ label: "Explore our projects", href: "/projects" }}
      />
      <section className="section-pad">
        <div className="content-width about-story">
          <div>
            <p className="eyebrow eyebrow--dark">The Mangrove approach</p>
            <h2 className="editorial-heading">
              Designed around destination, detail and discovery.
            </h2>
          </div>
          <div className="about-story__copy">
            <p>
              The projects featured here bring together architectural
              visualizations and early concepts for hospitality destinations
              in Bangladesh. Mangrove Eco Resort in Kuakata is the primary
              resort focus, alongside The Deck in Cox’s Bazar.
            </p>
            <p>
              Explore each project separately. Specific scope, specifications,
              ownership and investment arrangements should be verified against
              the latest official documents.
            </p>
            <Link className="text-link" href="/contact">
              Request project information <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="principles-section">
        <div className="content-width">
          <div className="section-heading">
            <p className="eyebrow eyebrow--dark">What guides the work</p>
            <h2>Built on a clear point of view.</h2>
          </div>
          <div className="principle-grid">
            {principles.map((principle) => (
              <article className="principle-card" key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
          <div className="about-visual">
            <Image
              src="/images/mangrove/Mangrove03.webp"
              alt="Courtyard and landscaped water feature at Mangrove Eco Resort"
              fill
              sizes="(max-width: 700px) 100vw, 90vw"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
