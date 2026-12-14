import { socialProfiles } from "../site-content";

function SocialIcon({ name }: { name: string }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon__dot" cx="17.5" cy="6.8" r="1" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M14.2 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6h1.6V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.8v8h3.4Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle className="social-icon__dot" cx="6.5" cy="6.5" r="1.5" />
      <path
        d="M5 10h3v9H5zM10 10h2.9v1.2c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.6V19h-3v-4.2c0-1-.1-2.2-1.5-2.2s-1.7 1.1-1.7 2.1V19h-3z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Mangrove social media">
      {socialProfiles.map((profile) => (
        <a
          href={profile.href}
          key={profile.name}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit Mangrove on ${profile.name}`}
        >
          <SocialIcon name={profile.name} />
        </a>
      ))}
    </nav>
  );
}
