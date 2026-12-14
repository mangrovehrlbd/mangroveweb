import type { Metadata } from "next";
import ImageGallery from "../components/image-gallery";
import PageHero from "../components/page-hero";
import { projectGallery, theDeckGallery } from "../site-content";

export const metadata: Metadata = {
  title: "Project Gallery | Mangrove Hotel & Resort",
  description:
    "Browse architectural and resort visualizations for Mangrove Eco Resort and The Deck.",
};

export default function GalleryPage() {
  const images = [
    ...projectGallery,
    ...theDeckGallery.map((image) => ({
      ...image,
      category: "The Deck",
    })),
  ];

  return (
    <main>
      <PageHero
        eyebrow="Project gallery"
        title="A closer look at the concepts."
        description="Browse supplied architectural and resort visualizations across Mangrove Eco Resort and The Deck."
        image="/images/mangrove/Mangrove03.webp"
        imageAlt="Landscaped courtyard visualization at Mangrove Eco Resort"
      />
      <section className="section-pad gallery-section">
        <div className="content-width">
          <div className="section-heading gallery-page-heading">
            <p className="eyebrow eyebrow--dark">Visual library</p>
            <h2>Project imagery</h2>
            <p>Select any image to view it larger. Use the arrow keys to browse.</p>
          </div>
          <ImageGallery images={images} />
        </div>
      </section>
    </main>
  );
}
