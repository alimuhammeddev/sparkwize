/**
 * Single source of truth for Sparkwize business information.
 *
 * Everything here is taken from the existing website (sparkwize.co.uk).
 * Do not add certifications, addresses, statistics or reviews that the
 * business has not published. Where the original site gives no information
 * (email, street address, accreditation scheme), the field is left out
 * rather than invented.
 */

export const site = {
  name: "Sparkwize",
  legalName: "Sparkwize Emergency Electricians",
  tagline: "24/7 Emergency Electrician",
  promise: "When the lights go out, we show up.",
  url: "https://www.sparkwize.co.uk",
  description:
    "24/7 emergency electricians serving Oxford and surrounding areas. 45-minute average response, fixed pricing and fully insured, certified electricians.",
  phone: {
    display: "07717 455581",
    international: "+44 7717 455581",
    href: "tel:+447717455581",
  },
  whatsapp: {
    href: "https://wa.me/447717455581",
    display: "WhatsApp us",
  },
  area: {
    primary: "Oxford",
    label: "Oxford and surrounding areas",
  },
  availability: "24 hours a day, 7 days a week, 365 days a year",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

/** The four commitments published on the original "Why Sparkwize" section. */
export const commitments = [
  {
    value: "45",
    unit: "min",
    title: "Average response",
    body: "From your call to our van at your door.",
  },
  {
    value: "Fixed",
    unit: "",
    title: "Transparent pricing",
    body: "The price we quote is the price you pay. Always.",
  },
  {
    value: "100",
    unit: "%",
    title: "Fully insured",
    body: "Every job covered. Every electrician certified.",
  },
  {
    value: "24/7",
    unit: "",
    title: "Always available",
    body: "Nights, weekends, bank holidays. We answer.",
  },
] as const;

export const spotlessGuarantee = {
  title: "Spotless Guarantee",
  body: "If we leave a mark, we come back and fix it, free. Your home is treated with the same care as our own.",
};

/** Verbatim customer testimonials from the existing website. */
export const testimonials = [
  {
    quote:
      "Power went out at 11pm with two kids asleep. Sparkwize arrived in 30 minutes and had us back up within the hour. Absolute lifesavers.",
    name: "Sarah M.",
    location: "Kensington",
  },
  {
    quote:
      "Fixed pricing meant no nasty surprises. The electrician explained everything clearly and left the place spotless. Will use again.",
    name: "James T.",
    location: "Islington",
  },
  {
    quote:
      "Our office lost power on a Monday morning. They rerouted our supply and had us operational before lunch. Professional, calm, efficient.",
    name: "Rachel K.",
    location: "Shoreditch",
  },
] as const;
