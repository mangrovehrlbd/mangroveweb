import Image from "next/image";
import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  action?: { label: string; href: string };
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  action,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="content-width page-hero__grid">
        <div className="page-hero__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
          {action && (
            <Link className="button button--primary" href={action.href}>
              {action.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <div className="page-hero__image">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 700px) 100vw, 50vw" />
        </div>
      </div>
    </section>
  );
}
