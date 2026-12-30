import type { Metadata } from "next";
import Link from "next/link";
import {
  business,
  displayPhone,
  hasPhone,
  telLink,
  whatsappLink
} from "@/data/business";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="container section narrow">
      <h1>Contact us</h1>
      <p className="lead">We cover {business.serviceArea}.</p>
      <p>Call or message us from {business.hours.label}.</p>
      {hasPhone ? (
        <div className="actions">
          <a href={telLink} className="button">
            Call {displayPhone}
          </a>
          <a
            href={whatsappLink("Hello, I have a question about a trip.")}
            className="button button--accent"
          >
            WhatsApp us
          </a>
        </div>
      ) : (
        <p>Our phone number is coming soon.</p>
      )}
      <p>
        Ready with a date? <Link href="/book">Send a booking request</Link>.
      </p>
    </section>
  );
}
