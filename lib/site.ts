export const siteConfig = {
  name: "Levit Jewelers",
  legalName: "Levit Jewelers Inc",
  description:
    "Family-owned jewelers in Massapequa Park for 40+ years. Honest pricing, expert repairs at every level, custom design, and fine jewelry you can trust. Walk-ins welcome.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  phone: "(516) 795-0081",
  phoneHref: "tel:+15167950081",
  email: "levitjewelers@verizon.net",
  emailHref: "mailto:levitjewelers@verizon.net",
  address: {
    street: "1000 Park Blvd",
    city: "Massapequa Park",
    region: "NY",
    postalCode: "11762",
    country: "US",
  },
  addressLine: "1000 Park Blvd, Massapequa Park, NY 11762",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Levit+Jewelers+1000+Park+Blvd+Massapequa+Park+NY+11762",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Levit+Jewelers+1000+Park+Blvd+Massapequa+Park+NY+11762",
  yelpUrl: "https://www.yelp.com/biz/levit-jewelers-massapequa-park",
  facebookUrl: "https://www.facebook.com/Levit.Jewelry/",
  hours: [
    { days: "Tuesday – Saturday", time: "10:30 AM – 6:00 PM" },
    { days: "Sunday – Monday", time: "Closed" },
  ],
  /** Schema.org OpeningHoursSpecification */
  openingHoursSpecification: [
    {
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:30",
      closes: "18:00",
    },
  ],
  foundedYear: 1987,
  geo: {
    latitude: 40.6804,
    longitude: -73.4546,
  },
  /** Nearby areas we serve for local SEO / schema */
  areaServed: [
    "Massapequa Park",
    "Massapequa",
    "East Massapequa",
    "Seaford",
    "Wantagh",
    "Amityville",
    "North Amityville",
    "Farmingdale",
    "East Meadow",
    "Bellmore",
    "Merrick",
    "Long Island",
  ],
} as const

export function getAbsoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "")
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${base}${normalized}`
}
