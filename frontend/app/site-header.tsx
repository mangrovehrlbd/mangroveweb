"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Mangrove Resort", "/mangrove-eco-resort"],
  ["The Deck", "/the-deck"],
  ["Investment", "/investment"],
  ["Gallery", "/gallery"],
  ["Brochure", "/brochure"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="content-width site-header__inner">
        <Link
          className="site-header__brand"
          href="/"
          aria-label="Mangrove Hotel & Resort home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/ml.png"
            alt=""
            width={207}
            height={62}
            sizes="152px"
            loading="eager"
          />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link
              href={href}
              key={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            className="site-nav__cta"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Inquire now <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
