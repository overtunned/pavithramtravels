import type { Metadata } from "next";
import { packages } from "@/data/packages";
import BookingForm from "./BookingForm";

export const metadata: Metadata = { title: "Book a date" };

export default function BookPage({
  searchParams
}: {
  searchParams: { package?: string };
}) {
  const wanted = searchParams.package;
  const initial =
    wanted === "custom" || packages.some((p) => p.slug === wanted)
      ? wanted!
      : packages[0].slug;

  return (
    <section className="container section narrow">
      <h1>Book a date</h1>
      <p className="lead">
        No payment now. We will call you to confirm the date, plan and price.
      </p>
      <BookingForm key={initial} initial={initial} />
    </section>
  );
}
