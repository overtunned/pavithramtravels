import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import {
  business,
  displayPhone,
  hasPhone,
  telLink,
  whatsappLink
} from "@/data/business";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], display: "swap" });

// Tells Google who the business is. The street address is left out on purpose.
const businessData = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: business.name,
  url: business.url,
  telephone: `+${business.phone}`,
  image: `${business.url}/photos/share.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.base,
    addressRegion: "Kerala",
    addressCountry: "IN"
  },
  areaServed: Object.values(business.places).flat(),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    opens: business.hours.opens,
    closes: business.hours.closes
  }
};

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_IN",
    images: [{ url: "/photos/share.jpg", width: 1200, height: 630 }]
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: "Pavithram Travels | Kochi to Trivandrum tours by private Traveller",
    template: "%s | Pavithram Travels"
  },
  description:
    "Day trips, multi-day tours and transfers across South Kerala in a private Traveller. Pick a date and we will call you to confirm."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={jost.className}>
        <header className="header">
          <div className="container header__row">
            <Link href="/home">
              <Image
                src="/main-logo-white.svg"
                alt={business.name}
                width={180}
                height={47}
                priority
              />
            </Link>
            <nav className="nav">
              <Link href="/home">Home</Link>
              <Link href="/packages">Packages</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/book" className="button button--accent">
                Book a date
              </Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
        />

        <footer className="footer">
          <div className="container">
            <p>
              <strong>{business.name}</strong>
            </p>
            <p>
              Based in {business.base}. {business.serviceArea}.
            </p>
            <p>
              <Link href="/tempo-traveller-hire">Tempo Traveller hire</Link>
            </p>
            {hasPhone && (
              <p>
                <a href={telLink}>{displayPhone}</a> ·{" "}
                <a href={whatsappLink("Hello, I have a question about a trip.")}>
                  WhatsApp
                </a>
              </p>
            )}
            <p>
              © {new Date().getFullYear()} {business.name}
            </p>
            <p className="credit">
              Home page photo:{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Houseboats,_India.jpg">
                Kerala backwaters by Vyacheslav Argenberg
              </a>
              ,{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
              , cropped and darkened.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
