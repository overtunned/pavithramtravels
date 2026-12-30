"use client";

import { FormEvent, useEffect, useState } from "react";
import { business, hasPhone, whatsappLink } from "@/data/business";
import { packages } from "@/data/packages";

// Today's date in India, as YYYY-MM-DD.
const todayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date()
  );

export default function BookingForm({ initial }: { initial: string }) {
  const [today, setToday] = useState("");
  const [link, setLink] = useState("");

  useEffect(() => setToday(todayInIndia()), []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const trip =
      packages.find((p) => p.slug === get("package"))?.title ?? "Custom trip";
    const date = get("date").split("-").reverse().join("-");

    const message = [
      `Hello ${business.name}, I would like to book a trip.`,
      `Trip: ${trip}`,
      `Date: ${date}`,
      `Passengers: ${get("people")}`,
      `Pick-up: ${get("pickup")}`,
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      get("notes") && `Notes: ${get("notes")}`
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(message);
    setLink(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={submit} onChange={() => setLink("")}>
      <label>
        Trip
        <select name="package" defaultValue={initial}>
          {packages.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title} ({p.duration})
            </option>
          ))}
          <option value="custom">Custom trip</option>
        </select>
      </label>
      <label>
        Travel date (start)
        <input type="date" name="date" min={today} required />
      </label>
      <label>
        Passengers
        <input
          type="number"
          name="people"
          min={1}
          max={business.maxPassengers}
          required
        />
      </label>
      <label>
        Pick-up place
        <input name="pickup" required maxLength={120} />
      </label>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        Your phone number
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          required
          pattern="[0-9+ \-]{10,18}"
          title="Enter a phone number with at least 10 digits"
        />
      </label>
      <label>
        Anything else? (optional)
        <textarea name="notes" rows={3} maxLength={500} />
      </label>

      <button className="button button--accent" disabled={!hasPhone || !today}>
        {hasPhone ? "Send on WhatsApp" : "Online booking coming soon"}
      </button>

      {link && (
        <p role="status">
          Press send in WhatsApp to finish. Your date is booked only after we
          call and confirm. <a href={link}>WhatsApp did not open?</a>
        </p>
      )}
    </form>
  );
}
