import type { Metadata } from "next";
import ScrollReveal from "./components/scroll-reveal";
import WhatsAppButton from "./components/whatsapp-button";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mangrove Hotel & Resort | Coastal Hospitality Projects",
  description:
    "Explore Mangrove Hotel & Resort projects, including Mangrove Eco Resort in Kuakata and The Deck in Cox’s Bazar.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: "Mangrove Hotel & Resort | Bangladesh",
    description:
      "Discover coastal hospitality projects by Mangrove Hotel & Resort.",
    type: "website",
    locale: "en_BD",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      {/* Browser extensions can inject body attributes before hydration. */}
      <body suppressHydrationWarning>
        <ScrollReveal />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
