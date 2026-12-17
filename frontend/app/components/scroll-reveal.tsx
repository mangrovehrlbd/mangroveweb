"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const revealSelector = [
  ".page-hero__copy",
  ".page-hero__image",
  ".overview__copy",
  ".overview__visual",
  ".home-pricing__project",
  ".experience__feature",
  ".facility",
  ".package-card",
  ".project-card",
  ".principle-card",
  ".gallery-tile",
  ".project-facts__grid > div",
  ".project-image",
  ".deck-image",
  ".project-price-card",
  ".combo-pricing__card",
  ".resort-facility",
  ".brochure-card",
].join(",");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = new Set(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );

    document
      .querySelectorAll<HTMLElement>("main > section:not(.hero):not(.page-hero)")
      .forEach((section) => {
        if (!section.querySelector(revealSelector)) {
          targets.add(section);
        }
      });

    if (targets.size === 0) {
      return;
    }

    const siblingIndexes = new Map<Element, number>();
    targets.forEach((target) => {
      const parent = target.parentElement;
      const index = siblingIndexes.get(parent ?? target) ?? 0;
      siblingIndexes.set(parent ?? target, index + 1);
      target.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, 3) * 70}ms`,
      );
      target.dataset.reveal = "pending";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.dataset.reveal = "visible";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    document.documentElement.classList.add("has-scroll-reveal");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
      targets.forEach((target) => {
        delete target.dataset.reveal;
        target.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
