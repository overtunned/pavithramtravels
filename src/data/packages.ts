export const areas = [
  "Kochi and the backwaters",
  "Hills and forests",
  "Trivandrum and the coast",
  "Temples and pilgrimage",
  "Longer trips"
] as const;

export type TourPackage = {
  area: (typeof areas)[number];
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
    area: "Longer trips",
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
    area: "Kochi and the backwaters",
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
    area: "Trivandrum and the coast",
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
    area: "Trivandrum and the coast",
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
    area: "Hills and forests",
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
    area: "Longer trips",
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
  },
  {
    area: "Kochi and the backwaters",
    slug: "fort-kochi-day",
    title: "Fort Kochi & Mattancherry",
    duration: "1 day",
    route: "Kochi → Fort Kochi → Mattancherry → Marine Drive",
    summary:
      "A full day in old Kochi: churches, the palace, spice streets and the harbour.",
    days: [
      {
        title: "Old Kochi",
        stops: [
          "Chinese fishing nets",
          "St. Francis Church and Santa Cruz Basilica",
          "Mattancherry Palace",
          "Jew Town and the spice market",
          "Evening at Marine Drive"
        ]
      }
    ],
    goodToKnow: [
      "Some sights close on certain days, so tell us your date and we will check."
    ]
  },
  {
    area: "Kochi and the backwaters",
    slug: "kumarakom-kottayam",
    title: "Kumarakom & Vembanad Lake",
    duration: "1 day",
    route: "Kochi → Vaikom → Kumarakom → Kochi",
    summary:
      "A quiet day beside Vembanad Lake, with a temple stop on the way.",
    days: [
      {
        title: "Lake day",
        stops: [
          "Vaikom Mahadeva Temple",
          "Kumarakom Bird Sanctuary",
          "Boat ride on Vembanad Lake",
          "Village lunch"
        ]
      }
    ],
    goodToKnow: [
      "Boat and sanctuary tickets are separate."
    ]
  },
  {
    area: "Hills and forests",
    slug: "munnar-2-days",
    title: "Munnar Tea Hills",
    duration: "2 days",
    route: "Kochi → Munnar → Kochi",
    summary:
      "Tea gardens, waterfalls and cool mountain air.",
    days: [
      {
        title: "Up to Munnar",
        stops: [
          "Cheeyappara and Valara waterfalls",
          "Spice garden visit",
          "Tea gardens in the evening"
        ]
      },
      {
        title: "Around Munnar",
        stops: [
          "Eravikulam National Park",
          "Mattupetty Dam and Echo Point",
          "Tea Museum",
          "Drive back to Kochi"
        ]
      }
    ],
    goodToKnow: [
      "Stay, meals and entry tickets are separate.",
      "Eravikulam closes for part of the year, so we will check for your date."
    ]
  },
  {
    area: "Hills and forests",
    slug: "thekkady-2-days",
    title: "Thekkady & Periyar",
    duration: "2 days",
    route: "Kochi → Kottayam → Thekkady → Kochi",
    summary:
      "Spice country and the Periyar forest.",
    days: [
      {
        title: "To Thekkady",
        stops: [
          "Drive up through Kottayam",
          "Spice plantation walk",
          "Kalaripayattu or Kathakali show in the evening"
        ]
      },
      {
        title: "Periyar",
        stops: [
          "Boat ride on Periyar Lake",
          "Kumily spice shops",
          "Drive back"
        ]
      }
    ],
    goodToKnow: [
      "Stay, boat tickets and show tickets are separate. Boat seats sell out, so book early."
    ]
  },
  {
    area: "Hills and forests",
    slug: "vagamon-day",
    title: "Vagamon Meadows",
    duration: "1 day",
    route: "Kochi or Kottayam → Vagamon → back",
    summary:
      "Rolling meadows, pine forest and misty viewpoints.",
    days: [
      {
        title: "Meadows and pines",
        stops: [
          "Vagamon meadows",
          "Pine forest",
          "Thangalpara viewpoint",
          "Tea estate drive back"
        ]
      }
    ],
    goodToKnow: [
      "Adventure park tickets are separate."
    ]
  },
  {
    area: "Hills and forests",
    slug: "thenmala-palaruvi",
    title: "Thenmala & Palaruvi Falls",
    duration: "1 day",
    route: "Trivandrum or Kollam → Thenmala → Palaruvi → back",
    summary:
      "Forest, a dam and a waterfall in eastern Kollam.",
    days: [
      {
        title: "Into the forest",
        stops: [
          "Thenmala eco-tourism area",
          "Thenmala Dam",
          "Deer rehabilitation centre",
          "Palaruvi waterfall"
        ]
      }
    ],
    goodToKnow: [
      "Palaruvi depends on the season and may be closed. We will check before the trip."
    ]
  },
  {
    area: "Hills and forests",
    slug: "konni-adavi",
    title: "Konni & Adavi",
    duration: "1 day",
    route: "Chengannur → Konni → Adavi → back",
    summary:
      "The forests of Pathanamthitta: elephants and a coracle ride.",
    days: [
      {
        title: "Pathanamthitta forests",
        stops: [
          "Konni elephant centre",
          "Coracle ride at Adavi",
          "Riverside lunch"
        ]
      }
    ],
    goodToKnow: [
      "Gavi needs a forest department permit and its own vehicle arrangement. Ask us if you want it."
    ]
  },
  {
    area: "Kochi and the backwaters",
    slug: "kollam-munroe-island",
    title: "Kollam & Munroe Island",
    duration: "1 day",
    route: "Kollam → Munroe Island → Ashtamudi Lake → back",
    summary:
      "Narrow canals by canoe and the wide Ashtamudi Lake.",
    days: [
      {
        title: "Canals and lake",
        stops: [
          "Canoe ride through Munroe Island canals",
          "Ashtamudi Lake",
          "Kollam beach",
          "Thangassery lighthouse"
        ]
      }
    ],
    goodToKnow: [
      "Canoe charges are separate."
    ]
  },
  {
    area: "Trivandrum and the coast",
    slug: "poovar-neyyar",
    title: "Poovar & Neyyar Dam",
    duration: "1 day",
    route: "Trivandrum → Neyyar Dam → Poovar → back",
    summary:
      "A dam in the hills and a boat to where river, lake and sea meet.",
    days: [
      {
        title: "Dam and estuary",
        stops: [
          "Neyyar Dam",
          "Boat ride at Poovar",
          "Poovar beach",
          "Vizhinjam on the way back"
        ]
      }
    ],
    goodToKnow: [
      "Boat charges are separate."
    ]
  },
  {
    area: "Temples and pilgrimage",
    slug: "sabarimala-drop",
    title: "Sabarimala Pilgrimage Ride",
    duration: "1 to 2 days",
    route: "Your pick-up → Erumeli → Nilakkal → back",
    summary:
      "Group travel for pilgrims, with pick-up from home, the airport or the railway station.",
    days: [
      {
        title: "Pilgrimage",
        stops: [
          "Pick-up at your place",
          "Optional stop at Erumeli",
          "Drop at Nilakkal",
          "We wait and bring you back"
        ]
      }
    ],
    goodToKnow: [
      "Where vehicles may stop and park is set by the police and changes by season.",
      "Darshan booking is done by the pilgrims."
    ]
  },
  {
    area: "Temples and pilgrimage",
    slug: "chengannur-temples",
    title: "Aranmula & Chengannur Temples",
    duration: "1 day",
    route: "Chengannur → Aranmula → Thiruvalla → back",
    summary:
      "Well-known temples around Chengannur and Aranmula.",
    days: [
      {
        title: "Temple circuit",
        stops: [
          "Chengannur Mahadeva Temple",
          "Aranmula Parthasarathy Temple",
          "See how the Aranmula metal mirror is made",
          "Sree Vallabha Temple, Thiruvalla"
        ]
      }
    ],
    goodToKnow: [
      "Temples close in the middle of the day and have a dress code."
    ]
  }
];
