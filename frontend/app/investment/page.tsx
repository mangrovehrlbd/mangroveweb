import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/page-hero";
import ProjectPriceSchedule from "../components/project-price-schedule";
import { fourProjectComboPackages, projectPriceSchedules } from "../site-content";

export const metadata: Metadata = {
  title: "Project Investment Packages | Mangrove Hotel & Resort",
  description:
    "Compare project-specific package prices and four-project combo packages from Mangrove Hotel & Resort.",
};

export default function InvestmentPage() {
  return (
    <main>
      <PageHero
        eyebrow="Mangrove Eco Resort · The Deck"
        title="Project-wise packages."
        description="Compare the separately priced Bronze, Silver, Gold and Platinum packages for each destination."
        image="/images/mangrove/Mangrove09.webp"
        imageAlt="Swimming pool concept at Mangrove Eco Resort"
        action={{ label: "Ask for details", href: "/contact" }}
      />
      <ProjectPriceSchedule
        title="Mangrove Eco Resort · Kuakata"
        description="Package prices, booking money, installment count and complimentary room details for this project."
        packages={projectPriceSchedules.mangrove}
        monthlyInstallmentNote="A monthly installment amount was not included in the Mangrove pricing details provided."
      />
      <ProjectPriceSchedule
        title="The Deck · Cox’s Bazar"
        description="Package prices, booking money, installment plan and complimentary room duration for this project."
        packages={projectPriceSchedules.theDeck}
      />
      <section className="combo-pricing section-pad" aria-labelledby="combo-pricing-title">
        <div className="content-width">
          <div className="section-heading section-heading--center">
            <p className="eyebrow eyebrow--dark">Portfolio combo</p>
            <h2 id="combo-pricing-title">Four-project combo packages</h2>
            <p>
              These combo prices cover the projects listed below and are
              separate from each project’s individual package schedule.
            </p>
          </div>
          <ul className="combo-pricing__projects">
            <li>Mangrove Eco Resort</li>
            <li>Suncare Hospital &amp; Diagnostic Centre</li>
            <li>Dhaka Fantasy Island (DFI)</li>
            <li>The Deck</li>
          </ul>
          <div className="combo-pricing__grid">
            {fourProjectComboPackages.map((item) => (
              <article className="combo-pricing__card" key={item.name}>
                <p className="combo-pricing__tier">Combo package</p>
                <h3>{item.name}</h3>
                <p className="combo-pricing__total">
                  <span>Total combo price</span>
                  <strong>{item.totalPrice}</strong>
                </p>
                <dl>
                  <div>
                    <dt>Booking amount</dt>
                    <dd>{item.bookingMoney}</dd>
                  </div>
                </dl>
                <Link className="text-link" href="/contact">
                  Ask about this combo <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="investment-disclaimer">
            <strong>Terms to confirm</strong>
            <p>
              Installment plans, package benefits and the exact ownership or
              entitlement structure were not included with these combo prices.
              Confirm all terms and availability with the company.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
