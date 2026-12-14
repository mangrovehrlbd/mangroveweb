import Link from "next/link";
import InquiryForm from "./inquiry-form";
import ProjectCard from "./components/project-card";
import { projectPriceSchedules, resortFacilities } from "./site-content";

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M3.5 10h12m-5-5 5 5-5 5" />
  </svg>
);

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

const pricingProjects = [
  {
    name: "Mangrove Eco Resort",
    location: "Kuakata · Patuakhali",
    href: "/mangrove-eco-resort",
    packages: projectPriceSchedules.mangrove,
  },
  {
    name: "The Deck",
    location: "Cox’s Bazar",
    href: "/the-deck",
    packages: projectPriceSchedules.theDeck,
  },
];

export default function Home() {
  return (
      <main>
        <section className="hero" id="home">
          <div className="hero__image" aria-hidden="true" />
          <div className="hero__shade" aria-hidden="true" />
          <div className="hero__content content-width">
            <SectionEyebrow>A future of luxury & nature</SectionEyebrow>
            <h1>
              Mangrove
              <span>Eco Resort</span>
            </h1>
            <p className="hero__location">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Sunrise Point, Kuakata, Patuakhali
            </p>
            <p className="hero__description">
              A five-star-standard resort concept where considered design,
              coastal nature and memorable hospitality come together.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#investment">
                Explore investment <ArrowIcon />
              </a>
              <Link className="button button--outline" href="/brochure">
                View brochures
              </Link>
            </div>
            <div className="hero__facts" aria-label="Project highlights">
              <div>
                <strong>14</strong>
                <span>Storey resort concept</span>
              </div>
              <div>
                <strong>191</strong>
                <span>Hotel rooms</span>
              </div>
              <div>
                <strong>140</strong>
                <span>Decimal project area</span>
              </div>
            </div>
          </div>
          <a className="hero__scroll" href="#about" aria-label="Scroll to project overview">
            <span />
          </a>
          <p className="hero__caption">Kuakata · Bangladesh</p>
        </section>

        <section className="overview section-pad" id="about">
          <div className="content-width overview__grid">
            <div className="overview__copy">
              <SectionEyebrow>About the project</SectionEyebrow>
              <h2>A landmark resort<br />in Kuakata</h2>
              <p>
                Mangrove Eco Resort is envisioned as a five-star-standard
                hospitality destination at Sunrise Point, Kuakata. The project
                brings together resort accommodation, private villa stays and
                a broad range of guest amenities.
              </p>
              <div className="overview__details">
                <div><strong>14 storeys</strong><span>Resort concept</span></div>
                <div><strong>191 rooms</strong><span>Rooms & suites</span></div>
                <div><strong>Duplex villas</strong><span>Private stays</span></div>
                <div><strong>Kuakata</strong><span>Patuakhali, Bangladesh</span></div>
              </div>
              <a className="text-link" href="#experience">
                Discover the resort <ArrowIcon />
              </a>
            </div>
            <div className="overview__visual">
              <div className="overview__photo" role="img" aria-label="Resort pool at dusk" />
              <div className="overview__photo-note">
                <span>01 / 03</span>
                <span>Designed for a slower pace</span>
              </div>
              <div className="overview__miniatures" aria-hidden="true">
                <div className="miniature miniature--one" />
                <div className="miniature miniature--two" />
                <div className="miniature miniature--three" />
              </div>
            </div>
          </div>
        </section>

        <section className="investment home-pricing section-pad" id="investment">
          <div className="content-width">
            <div className="section-heading section-heading--center">
              <SectionEyebrow>Project-wise pricing</SectionEyebrow>
              <h2>Packages for each destination</h2>
              <p>
                Bronze, Silver, Gold and Platinum packages are priced
                separately for each project—not as a combined package.
              </p>
            </div>
            <div className="home-pricing__projects">
              {pricingProjects.map((project) => (
                <article className="home-pricing__project" key={project.name}>
                  <header className="home-pricing__project-heading">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.location}</p>
                    </div>
                    <Link className="text-link" href={project.href}>
                      Full schedule <span aria-hidden="true">→</span>
                    </Link>
                  </header>
                  <div className="home-pricing__packages">
                    {project.packages.map((item) => (
                      <article className="home-pricing__package" key={item.name}>
                        <div className="home-pricing__package-heading">
                          <h4>{item.name}</h4>
                          <p>
                            <span>Total price</span>
                            <strong>{item.totalPrice}</strong>
                          </p>
                        </div>
                        <dl>
                          <div>
                            <dt>Booking amount</dt>
                            <dd>{item.bookingMoney}</dd>
                          </div>
                          <div>
                            <dt>Installment plan</dt>
                            <dd>
                              {item.installments} installments
                              {"monthlyInstallment" in item && item.monthlyInstallment
                                ? ` · ${item.monthlyInstallment}/month`
                                : " · monthly amount not stated"}
                            </dd>
                          </div>
                          <div className="home-pricing__room">
                            <dt>Complimentary room</dt>
                            <dd>{item.complimentaryRoom}</dd>
                          </div>
                        </dl>
                        {"note" in item && item.note && (
                          <p className="home-pricing__note">{item.note}</p>
                        )}
                      </article>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="investment__note">
              Confirm current availability and formal terms with the Mangrove
              team before making a decision.
            </p>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="content-width">
            <div className="experience__heading">
              <div className="section-heading">
                <SectionEyebrow>Resort highlights</SectionEyebrow>
                <h2>Space to unwind.<br />Room to explore.</h2>
              </div>
              <p>
                From restorative wellness to shared moments by the water, the
                resort concept brings a range of experiences together in one
                coastal destination.
              </p>
            </div>
            <div className="experience__feature">
              <div className="experience__photo" role="img" aria-label="Resort architecture surrounded by tropical greenery" />
              <div className="experience__feature-copy">
                <span className="experience__index">THE MANGROVE EXPERIENCE / 01</span>
                <h3>Rooted in nature.<br />Made for discovery.</h3>
                <p>
                  A considered resort concept that brings architecture,
                  hospitality and the natural character of Kuakata into focus.
                </p>
                <a className="text-link text-link--light" href="#contact">
                  Ask about the project <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="facility-list" aria-label="Planned resort facilities">
              {resortFacilities.map((facility, index) => (
                <div className="facility" key={facility}>
                  <span className="facility__number">0{index + 1}</span>
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-projects section-pad" id="projects">
          <div className="content-width">
            <div className="section-heading home-projects__heading">
              <div>
                <SectionEyebrow>Explore our projects</SectionEyebrow>
                <h2>Two destinations.<br />Distinct experiences.</h2>
              </div>
              <Link className="text-link" href="/projects">
                View all projects <ArrowIcon />
              </Link>
            </div>
            <div className="project-card-grid">
              <ProjectCard
                title="Mangrove Eco Resort"
                location="Sunrise Point · Kuakata"
                description="A coastal resort concept with rooms, suites, duplex villas and guest facilities."
                href="/mangrove-eco-resort"
                image="/images/mangrove/Mangrove%20Entry01.webp"
                imageAlt="Mangrove Eco Resort exterior visualization"
              />
              <ProjectCard
                title="The Deck"
                location="Cox’s Bazar"
                description="A hospitality project presented through hotel and sea-facing terrace visualizations."
                href="/the-deck"
                image="/images/the-deck/The%20deck-01.webp"
                imageAlt="The Deck exterior visualization"
              />
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact__backdrop" aria-hidden="true" />
          <div className="content-width contact__grid">
            <div className="contact__copy">
              <SectionEyebrow>Start a conversation</SectionEyebrow>
              <h2>Considering an<br />investment in Kuakata?</h2>
              <p>
                Share your details and the package you’d like to learn about.
                The inquiry form is a frontend preview and is not connected to a
                submission service yet.
              </p>
              <div className="contact__promise">
                <span className="contact__mark">M</span>
                <span>Mangrove Hotel & Resort Ltd.</span>
              </div>
            </div>
            <div className="contact__form">
              <div className="contact__form-heading">
                <span>INVESTOR ENQUIRY</span>
                <p>Request project information</p>
              </div>
              <InquiryForm />
            </div>
          </div>
        </section>

        <section className="location-strip">
          <div className="content-width location-strip__inner">
            <div>
              <SectionEyebrow>Find us</SectionEyebrow>
              <h2>Sunrise Point, Kuakata</h2>
              <p>Patuakhali, Bangladesh</p>
            </div>
            <a
              className="button button--dark"
              href="https://maps.google.com/?q=Sunrise+Point+Kuakata+Patuakhali"
              target="_blank"
              rel="noreferrer"
            >
              Explore the location <ArrowIcon />
            </a>
          </div>
        </section>
      </main>
  );
}
