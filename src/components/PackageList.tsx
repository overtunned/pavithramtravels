import Link from "next/link";
import { packages } from "@/data/packages";

export default function PackageList() {
  return (
    <ul className="cards">
      {packages.map((p) => (
        <li key={p.slug} className="card">
          <span className="tag">{p.duration}</span>
          <h3>{p.title}</h3>
          <p className="muted">{p.route}</p>
          <p>{p.summary}</p>
          <div className="actions">
            <Link href={`/packages/${p.slug}`} className="button">
              See itinerary
            </Link>
            <Link href={`/book?package=${p.slug}`} className="link">
              Book
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
