import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { packages } from "@/data/packages";

type Props = { params: { slug: string } };

const find = (slug: string) => packages.find((p) => p.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = find(params.slug);
  return { title: p?.title, description: p?.summary };
}

export default function PackagePage({ params }: Props) {
  const p = find(params.slug);
  if (!p) notFound();

  return (
    <article className="container section narrow">
      <Link href="/packages" className="link">
        ← All packages
      </Link>
      <span className="tag">{p.duration}</span>
      <h1>{p.title}</h1>
      <p className="muted">{p.route}</p>
      <p className="lead">{p.summary}</p>

      {p.days.map((day, i) => (
        <section key={day.title} className="day">
          <h2>
            {p.days.length > 1 && `Day ${i + 1}: `}
            {day.title}
          </h2>
          <ul>
            {day.stops.map((stop) => (
              <li key={stop}>{stop}</li>
            ))}
          </ul>
        </section>
      ))}

      {p.goodToKnow && (
        <section className="day">
          <h2>Good to know</h2>
          <ul>
            {p.goodToKnow.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      <p className="muted">Price is confirmed on the phone before you book.</p>
      <Link href={`/book?package=${p.slug}`} className="button button--accent">
        Book this trip
      </Link>
    </article>
  );
}
