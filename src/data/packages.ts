export type TourPackage = {
  slug: string;
  title: string;
  duration: string;
  route: string;
  summary: string;
  days: { title: string; stops: string[] }[];
  goodToKnow?: string[];
};

export const packages: TourPackage[] = [
  {
    slug: "kochi-trivandrum-transfer",
    title: "Kochi to Trivandrum Ride",
    duration: "1 day",
    route: "Kochi → Alappuzha → Kollam → Trivandrum (or the reverse)",
    summary:
      "A comfortable private ride between the two cities, for airport and station pick-ups, weddings and family visits. Add sightseeing stops if you have time.",
    days: [
      {
        title: "On the road",
        stops: [
          "Pick-up at your home, hotel, airport or railway station",
          "Optional stop at Alappuzha beach",
          "Optional stop at Ashtamudi Lake, Kollam",
          "Drop at your address"
        ]
      }
    ]
  },
  {
    slug: "kochi-alappuzha-backwaters",
    title: "Fort Kochi & Alappuzha Backwaters",
    duration: "1 day",
    route: "Kochi → Fort Kochi → Alappuzha → Kochi",
    summary:
      "Old Kochi in the morning and the Alappuzha backwaters in the afternoon.",
    days: [
      {
        title: "Fort Kochi and the backwaters",
        stops: [
          "Chinese fishing nets and Fort Kochi walk",
          "Mattancherry Palace and Jew Town",
          "Drive to Alappuzha",
          "Backwater boat ride",
          "Alappuzha beach before the drive back"
        ]
      }
    ],
    goodToKnow: ["Boat ride charges are separate."]
  },
  {
    slug: "jatayu-varkala",
    title: "Jatayu Rock & Varkala Cliff",
    duration: "1 day",
    route: "Trivandrum → Chadayamangalam → Varkala → Trivandrum",
    summary:
      "The giant Jatayu sculpture on its hilltop, then sunset from the Varkala cliff.",
    days: [
      {
        title: "Hills and sea",
        stops: [
          "Jatayu Earth's Center, Chadayamangalam",
          "Lunch on the way",
          "Janardanaswamy Temple, Varkala",
          "Varkala cliff and Papanasam beach at sunset"
        ]
      }
    ],
    goodToKnow: ["Entry and cable car tickets are separate."]
  },
  {
    slug: "trivandrum-kovalam",
    title: "Trivandrum City & Kovalam",
    duration: "1 day",
    route: "Trivandrum → Kovalam → Trivandrum",
    summary:
      "The capital's best-known sights followed by an evening at Kovalam beach.",
    days: [
      {
        title: "City and beach",
        stops: [
          "Sree Padmanabhaswamy Temple",
          "Napier Museum and Sri Chitra Art Gallery",
          "Lunch in the city",
          "Kovalam Lighthouse Beach"
        ]
      }
    ],
    goodToKnow: [
      "Padmanabhaswamy Temple admits Hindus only and has a traditional dress code.",
      "Museums have weekly holidays, so tell us your date and we will check."
    ]
  },
  {
    slug: "ponmudi-hills",
    title: "Ponmudi Hill Escape",
    duration: "1 day",
    route: "Trivandrum → Kallar → Ponmudi → Trivandrum",
    summary: "Hairpin bends, mist and tea gardens a short drive from the city.",
    days: [
      {
        title: "Up into the Western Ghats",
        stops: [
          "Drive out of Trivandrum",
          "Stop by the Kallar river",
          "Ponmudi viewpoints and tea estates",
          "Return by evening"
        ]
      }
    ],
    goodToKnow: [
      "The hill road can close in heavy rain. We will confirm before the trip."
    ]
  },
  {
    slug: "south-kerala-3-days",
    title: "South Kerala Backwaters & Beaches",
    duration: "3 days",
    route: "Kochi → Alappuzha → Varkala → Kovalam → Trivandrum",
    summary:
      "The whole stretch at an easy pace: heritage, backwaters, cliffs and beaches.",
    days: [
      {
        title: "Kochi to Alappuzha",
        stops: [
          "Fort Kochi and Mattancherry",
          "Drive to Alappuzha",
          "Overnight in a houseboat or homestay"
        ]
      },
      {
        title: "Alappuzha to Varkala",
        stops: [
          "Morning on the backwaters",
          "Drive via Kollam",
          "Sunset on Varkala cliff"
        ]
      },
      {
        title: "Varkala to Trivandrum",
        stops: [
          "Trivandrum city sights",
          "Kovalam beach",
          "Drop at the airport, station or hotel"
        ]
      }
    ],
    goodToKnow: [
      "Stay, meals, boats and entry tickets are separate. We can talk through options on the phone."
    ]
  }
];
