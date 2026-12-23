import { whatsappContact } from "../site-content";

export default function WhatsAppButton() {
  const href = `https://wa.me/${whatsappContact.number}?text=${encodeURIComponent(
    whatsappContact.message,
  )}`;

  return (
    <a
      className="whatsapp-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="whatsapp-button__label">Chat with us</span>
      <span className="whatsapp-button__icon">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            d="M16 4.2A11.8 11.8 0 0 0 5.8 21.9L4.2 27.8l6.1-1.6A11.8 11.8 0 1 0 16 4.2Z"
          />
          <path
            fill="currentColor"
            d="M21.51 17.6c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
          />
        </svg>
      </span>
    </a>
  );
}
