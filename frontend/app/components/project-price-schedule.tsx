import Link from "next/link";

type ProjectPriceTier = {
  name: string;
  totalPrice: string;
  bookingMoney: string;
  installments: string;
  monthlyInstallment?: string;
  complimentaryRoom: string;
  note?: string;
};

type ProjectPriceScheduleProps = {
  title: string;
  description: string;
  packages: ProjectPriceTier[];
  monthlyInstallmentNote?: string;
};

export default function ProjectPriceSchedule({
  title,
  description,
  packages,
  monthlyInstallmentNote,
}: ProjectPriceScheduleProps) {
  const headingId = `project-pricing-title-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section className="project-pricing section-pad" aria-labelledby={headingId}>
      <div className="content-width">
        <div className="section-heading project-pricing__heading">
          <p className="eyebrow eyebrow--dark">Project-wise price schedule</p>
          <h2 id={headingId}>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="project-price-grid">
          {packages.map((item, index) => (
            <article className="project-price-card" key={item.name}>
              <div className="project-price-card__heading">
                <span>0{index + 1}</span>
                <h3>{item.name}</h3>
              </div>
              <p className="project-price-card__total">{item.totalPrice}</p>
              <dl>
                <div>
                  <dt>Booking money</dt>
                  <dd>{item.bookingMoney}</dd>
                </div>
                <div>
                  <dt>Installments</dt>
                  <dd>{item.installments}</dd>
                </div>
                <div>
                  <dt>Monthly installment</dt>
                  <dd>{item.monthlyInstallment ?? "Not stated"}</dd>
                </div>
                <div>
                  <dt>Complimentary room</dt>
                  <dd>{item.complimentaryRoom}</dd>
                </div>
              </dl>
              {item.note && <p className="project-price-card__note">{item.note}</p>}
            </article>
          ))}
        </div>
        <div className="project-pricing__footnote">
          <p>
            This project-specific schedule is separate from the brochure
            ownership packages. Confirm current pricing and formal terms with
            the company.
          </p>
          {monthlyInstallmentNote && <p>{monthlyInstallmentNote}</p>}
          <Link className="text-link" href="/contact">
            Ask about this schedule <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
