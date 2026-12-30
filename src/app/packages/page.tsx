import type { Metadata } from "next";
import Link from "next/link";
import PackageList from "@/components/PackageList";

export const metadata: Metadata = { title: "Packages" };

export default function PackagesPage() {
  return (
    <section className="container section">
      <h1>South Kerala packages</h1>
      <p className="lead">
        Every trip is private and can be changed to suit you. Want something
        else? <Link href="/book?package=custom">Ask for a custom trip</Link>.
      </p>
      <PackageList />
    </section>
  );
}
