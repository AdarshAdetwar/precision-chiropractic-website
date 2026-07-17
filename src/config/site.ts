/**
 * Central site configuration.
 *
 * Change contact details, address, and the production URL here — every
 * page (footer, contact, JSON-LD, sitemap, robots.txt) reads from this
 * single source of truth.
 */

export const SITE = {
  name: "Precision Chiropractic & Spine Clinic",
  shortName: "Precision Chiropractic",
  tagline: "& Spine Clinic",
  /** Production URL. No trailing slash. Update when the custom domain is live. */
  url: "https://precisionchiropractic.in",
  description:
    "Evidence-based chiropractic care, physiotherapy, and pain management in South Bopal, Ahmedabad.",
  locale: "en-IN",
  logo: "/logo-512.png",
} as const;

export const CONTACT = {
  email: "info@precisionchiropractic.in",
  phone: "+918668847197",
  phoneDisplay: "+91 86688 47197",
  whatsapp: "918668847197",
  /** Pre-filled message used by every WhatsApp CTA (wa.me links). */
  whatsappMessage: "Hi, I'd like to book an appointment at Precision Chiropractic & Spine Clinic.",
  address: {
    streetAddress: "A Block, Shop 128, Aarohi Galleria, Arohi Crest Rd",
    locality: "South Bopal",
    city: "Ahmedabad",
    region: "Gujarat",
    postalCode: "380057",
    country: "IN",
    full: "A Block, Shop 128, Aarohi Galleria, South Bopal, Ahmedabad — 380057",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Precision%20Chiropractic%20%26%20Spine%20Clinic%2C%20A%20Block%2C%20Shop%20128%2C%20Aarohi%20Galleria%2C%20Arohi%20Crest%20Rd%2C%20South%20Bopal%2C%20Ahmedabad%2C%20Gujarat%20380057%2C%20India",
  hours: {
    weekdays: "Mon–Fri: 9 AM – 7 PM",
    saturday: "Sat: 9 AM – 5 PM",
    sunday: "Sunday: Closed",
    openingSchema: ["Mo-Fr 09:00-19:00", "Sa 09:00-17:00"],
  },
  social: {
    facebook: "https://facebook.com/precisionchiropracticspine",
    instagram: "https://instagram.com/precisionchiropracticspine",
    youtube: "https://youtube.com/@precisionchiropracticspine",
  },
} as const;

/** Absolute URL for a route path. */
export const absoluteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
