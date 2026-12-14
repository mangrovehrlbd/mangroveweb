import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  location: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export default function ProjectCard({
  title,
  location,
  description,
  href,
  image,
  imageAlt,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link href={href} className="project-card__image">
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 700px) 100vw, 50vw" />
        <span aria-hidden="true">Explore project ↗</span>
      </Link>
      <div className="project-card__copy">
        <p>{location}</p>
        <h3><Link href={href}>{title}</Link></h3>
        <p>{description}</p>
        <Link className="text-link" href={href}>
          View project <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
