import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link } from "@tanstack/react-router";
import {
  MessageSquare,
  CalendarCheck2,
  BadgeCheck,
  Car,
  Accessibility,
  ShieldCheck,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import Contact from "../components/home/Contact";
import { CONTACT, SITE } from "../config/site";

const SITE_URL = SITE.url;

const responseSteps = [
  {
    icon: MessageSquare,
    title: "You Reach Out",
    description: "Call, WhatsApp, or send an enquiry — whichever is easiest for you.",
  },
  {
    icon: BadgeCheck,
    title: "We Respond Fast",
    description: "Our front desk replies within clinic hours, usually in under 30 minutes.",
  },
  {
    icon: CalendarCheck2,
    title: "You're Booked",
    description: "We confirm a time that suits you — most patients are seen within 48 hours.",
  },
];

const practicalInfo = [
  {
    icon: Car,
    title: "Parking",
    description:
      "Free parking is available right outside Aarohi Galleria, a short walk from our entrance.",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description:
      "The clinic is on the ground floor with step-free access, suitable for patients with limited mobility.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description:
      "We accept cash, cards and UPI. Our front desk can help you understand documentation for insurance reimbursement where applicable.",
  },
  {
    icon: ClipboardList,
    title: "First Visit",
    description:
      "Not sure what to bring or expect? We've laid out exactly what your first visit looks like.",
    link: "/patient-resources/first-visit",
  },
];

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const breadcrumbItems = [{ label: "Contact Us" }];

const contactJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: SITE.name,
    url: SITE.url,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.streetAddress,
      addressLocality: `${CONTACT.address.locality}, ${CONTACT.address.city}`,
      addressRegion: CONTACT.address.region,
      postalCode: CONTACT.address.postalCode,
      addressCountry: CONTACT.address.country,
    },
    openingHours: CONTACT.hours.openingSchema,
  },
  buildBreadcrumbSchema(breadcrumbItems, SITE_URL),
];

function ContactPageRoute() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 hero-pattern" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-8 md:pt-10 pb-16 md:pb-20 text-center">
          <Breadcrumbs
            items={breadcrumbItems}
            className="flex justify-center mb-6 [&_a]:text-primary-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_ol]:text-primary-200/80 [&_svg]:text-primary-300/60"
          />
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-teal-300 text-sm font-semibold tracking-wide">
              We'd Love to Hear From You
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-white">
            Let's Start Your <span className="text-teal-300">Recovery Journey</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Call, WhatsApp, or stop by our South Bopal clinic — our team is ready to help you take
            the first step toward pain-free living.
          </p>
        </div>
      </section>

      {/* What happens after you reach out */}
      <section className="py-16 md:py-20 section-tint">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-tag">No Guesswork</span>
            <h2 className="section-heading mb-4">What Happens After You Reach Out</h2>
            <p className="section-subheading">
              We know reaching out is often the hardest part. Here's exactly what happens next.
            </p>
          </div>
          <div className="relative grid sm:grid-cols-3 gap-6">
            <div className="hidden sm:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200" />
            {responseSteps.map(({ icon: Icon, title, description }, i) => (
              <div key={title} className="relative text-center">
                <div className="relative z-10 mx-auto w-16 h-16 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-md mb-5">
                  <Icon size={26} />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-teal-400 text-primary-950 text-xs font-bold flex items-center justify-center shadow">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-neutral-900 text-lg mb-2">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical info — reduces first-visit anxiety */}
      <section className="py-16 md:py-20 section-glow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-tag">Good to Know</span>
            <h2 className="section-heading mb-4">Before You Visit</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {practicalInfo.map(({ icon: Icon, title, description, link }) => {
              const content = (
                <>
                  <div className="w-11 h-11 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={20} className="text-primary-600" />
                  </div>
                  <h3 className="font-heading font-bold text-neutral-900 text-base mb-2">
                    {title}
                  </h3>
                  <p className="text-neutral-500 text-sm leading-relaxed mb-3">{description}</p>
                  {link && (
                    <span className="inline-flex items-center gap-1.5 text-primary-600 text-sm font-semibold">
                      Read the guide <ArrowRight size={14} />
                    </span>
                  )}
                </>
              );
              return link ? (
                <Link
                  key={title}
                  to={link}
                  className="card p-6 group hover:-translate-y-0.5 transition-all"
                >
                  {content}
                </Link>
              ) : (
                <div key={title} className="card p-6">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full contact details + map (shared with homepage) */}
      <Contact />
    </>
  );
}

export const Route = createFileRoute("/contact")({
  head: () =>
    createSeoHead({
      title: "Contact Us | Precision Chiropractic & Spine Clinic, South Bopal, Ahmedabad",
      description:
        "Get in touch with Precision Chiropractic & Spine Clinic in South Bopal, Ahmedabad. Call, WhatsApp, or visit us to book your consultation.",
      canonical: "/contact",
      keywords:
        "contact chiropractor Ahmedabad, precision chiropractic phone number, South Bopal clinic address",
      jsonLd: contactJsonLd,
    }),
  component: ContactPageRoute,
});
