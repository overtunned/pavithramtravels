// Everything about the business that may change lives in this file.
export const business = {
  name: "Pavithram Travels",
  tagline: "Private Traveller trips across South Kerala",

  // Country code + number, digits only. Example for India: "919876543210".
  // While this is empty, the site shows "number coming soon" and takes no bookings.
  phone: "918111962352",

  // How many passengers the Traveller seats.
  maxPassengers: 26,

  serviceArea: "Kochi to Thiruvananthapuram (Trivandrum) and places in between"
};

export const hasPhone = /^\d{10,15}$/.test(business.phone);

export const displayPhone = `+${business.phone.slice(0, 2)} ${business.phone.slice(2, 7)} ${business.phone.slice(7)}`;

export const telLink = `tel:+${business.phone}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${business.phone}?text=${encodeURIComponent(message)}`;
