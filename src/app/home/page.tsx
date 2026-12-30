import type { Metadata } from "next";
import Link from "next/link";
import PackageList from "@/components/PackageList";
import { business } from "@/data/business";

export const metadata: Metadata = { alternates: { canonical: "/home" } };

const steps = [
  ["Choose a trip", "Pick a package, or tell us your own route."],
  ["Pick your date", "Send your date and details on WhatsApp."],
  ["We call you", "We confirm the date, plan and price on the phone. No online payment."]
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>See South Kerala in your own private Traveller</h1>
          <p>Every tourist spot from Kochi to Trivandrum: backwaters, beaches,
            temples and hills. Based in {business.base}.</p>
          <div className="actions">
            <Link href="/book" className="button button--accent">
              Book a date
            </Link>
            <Link href="/packages" className="button button--light">
              View packages
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Trips and itineraries</h2>
        <p className="lead">
          Just need the vehicle? See{" "}
          <Link href="/tempo-traveller-hire">Tempo Traveller hire</Link>.
        </p>
        <PackageList />
      </section>

      <section className="band">
        <div className="container section">
          <h2>How booking works</h2>
          <ol className="steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section">
        <h2>Why travel with us</h2>
        <p className="lead">
          We are a small family business with one Traveller. Your group gets the
          whole vehicle, you deal directly with the person taking you, and the
          plan can bend around your day.
        </p>
      </section>
    </>
  );
}
