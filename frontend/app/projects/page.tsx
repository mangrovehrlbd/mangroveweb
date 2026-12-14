import type { Metadata } from "next";
import PageHero from "../components/page-hero";
import ProjectCard from "../components/project-card";

export const metadata: Metadata = {
  title: "Projects | Mangrove Hotel & Resort",
  description:
    "Explore Mangrove Eco Resort in Kuakata and The Deck in Cox’s Bazar.",
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our projects"
        title="Distinct destinations. One coastal outlook."
        description="Explore the hospitality concepts and architectural visualizations currently featured by Mangrove Hotel & Resort."
        image="/images/the-deck/The%20Deck%20view-01.webp"
        imageAlt="Sea-facing terrace concept at The Deck"
      />
      <section className="section-pad">
        <div className="content-width">
          <div className="section-heading project-index-heading">
            <p className="eyebrow eyebrow--dark">Featured developments</p>
            <h2>Explore by destination</h2>
            <p>
              Each project has its own setting and information. Please confirm
              project-specific terms directly before making an investment
              decision.
            </p>
          </div>
          <div className="project-card-grid">
            <ProjectCard
              title="Mangrove Eco Resort"
              location="Sunrise Point · Kuakata"
              description="A five-star-standard resort concept with rooms, suites, duplex villas and guest facilities."
              href="/mangrove-eco-resort"
              image="/images/mangrove/Mangrove%20Entry01.webp"
              imageAlt="Mangrove Eco Resort architectural visualization"
            />
            <ProjectCard
              title="The Deck"
              location="Cox’s Bazar"
              description="A coastal hospitality project represented through hotel and sea-facing terrace visualizations."
              href="/the-deck"
              image="/images/the-deck/The%20deck-01.webp"
              imageAlt="The Deck hotel exterior visualization"
            />
          </div>
        </div>
      </section>
      <section className="project-index-note">
        <div className="content-width">
          <p>
            Further project profiles will be added when verified descriptions
            and approved visual materials are available.
          </p>
        </div>
      </section>
    </main>
  );
}
