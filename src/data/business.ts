// Everything about the business that may change lives in this file.
export const business = {
  name: "Pavithram Travels",
  tagline: "Private Traveller trips across South Kerala",

  // Country code + number, digits only. Example for India: "919876543210".
  // While this is empty, the site shows "number coming soon" and takes no bookings.
  phone: "918111962352",

  // How many passengers the Traveller seats.
  maxPassengers: 26,

  serviceArea: "South Kerala, from Kochi to Trivandrum",

  url: "https://pavithramtravels.in",

  // When calls and WhatsApp messages are answered, India time, every day.
  hours: { opens: "04:00", closes: "22:00", label: "4 am to 10 pm, every day" },

  // Town the Traveller is based in.
  base: "Chengannur",

  // Places covered by the itineraries, grouped for the hire page and for Google.
  places: {
    "Central Kerala": [
      "Chengannur",
      "Aranmula",
      "Thiruvalla",
      "Pathanamthitta",
      "Konni",
      "Sabarimala",
      "Erumeli"
    ],
    "Kochi and the backwaters": [
      "Kochi",
      "Fort Kochi",
      "Mattancherry",
      "Vaikom",
      "Kumarakom",
      "Kottayam",
      "Alappuzha"
    ],
    "Hills and forests": [
      "Munnar",
      "Thekkady",
      "Vagamon",
      "Thenmala",
      "Palaruvi",
      "Ponmudi"
    ],
    "Trivandrum and the coast": [
      "Kollam",
      "Munroe Island",
      "Chadayamangalam (Jatayu)",
      "Varkala",
      "Trivandrum",
      "Kovalam",
      "Poovar",
      "Neyyar Dam"
    ]
  }
};

export const hasPhone = /^\d{10,15}$/.test(business.phone);

export const displayPhone = `+${business.phone.slice(0, 2)} ${business.phone.slice(2, 7)} ${business.phone.slice(7)}`;

export const telLink = `tel:+${business.phone}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${business.phone}?text=${encodeURIComponent(message)}`;
