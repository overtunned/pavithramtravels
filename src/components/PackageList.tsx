import Link from "next/link";
import { areas, packages } from "@/data/packages";

export default function PackageList() {
  return (
    <>
      {areas.map((area) => (
        <div key={area} className="area">
          <h3 className="area__title">{area}</h3>
          <ul className="cards">
            {packages
              .filter((p) => p.area === area)
              .map((p) => (
                <li key={p.slug} className="card">
                  <span className="tag">{p.duration}</span>
                  <h4>{p.title}</h4>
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
        </div>
      ))}
    </>
  );
}
