import type { Metadata } from "next";
import Link from "next/link";
import { business, displayPhone, telLink } from "@/data/business";

export const metadata: Metadata = {
  title: "Tempo Traveller hire in Chengannur, Kochi to Trivandrum",
  description:
    "Hire a private Tempo Traveller with driver from Chengannur: airport transfers, family trips, weddings, pilgrimages and tours from Kochi to Trivandrum.",
  alternates: { canonical: "/tempo-traveller-hire" }
};

const uses = [
  "Kochi and Trivandrum airport or railway station pick-up and drop",
  "Family holidays and multi-day tours",
  "Weddings and functions",
  "Temple visits and pilgrimages",
  "School, college and office outings"
];

export default function HirePage() {
  return (
    <article className="container section narrow">
      <h1>Tempo Traveller hire in Chengannur and South Kerala</h1>
      <p className="lead">
        A private Traveller with driver, based in {business.base} and travelling
        anywhere from Kochi to Trivandrum. Your group gets the whole vehicle.
      </p>

      <section className="day">
        <h2>What people hire it for</h2>
        <ul>
          {uses.map((use) => (
            <li key={use}>{use}</li>
          ))}
        </ul>
      </section>

      <section className="day">
        <h2>Places we cover</h2>
        {Object.entries(business.places).map(([area, places]) => (
          <p key={area}>
            <strong>{area}:</strong> {places.join(", ")}
          </p>
        ))}
      </section>

      <section className="day">
        <h2>Price</h2>
        <p>
          It depends on the dates, distance and number of days. Send your plan
          and we will call you with the price. No online payment.
        </p>
      </section>

      <div className="actions">
        <Link href="/book?package=custom" className="button button--accent">
          Ask for a date
        </Link>
        <a href={telLink} className="button">
          Call {displayPhone}
        </a>
      </div>
      <p className="day">
        Not sure where to go? <Link href="/packages">See our itineraries</Link>{" "}
        across {business.serviceArea}.
      </p>
    </article>
  );
}
