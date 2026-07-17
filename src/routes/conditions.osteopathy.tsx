import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link } from "@tanstack/react-router";
import { Phone, Waves, ArrowRight } from "lucide-react";
import ConditionCategorySection from "../components/conditions/ConditionCategorySection";
import { osteopathyCategories } from "../data/conditions";
import { SITE, CONTACT } from "../config/site";

const PHONE = CONTACT.phone;

function OsteopathyConditionsPageRoute() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/25 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute inset-0 hero-pattern" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <Waves size={14} className="text-teal-300" />
            <span className="text-teal-300 text-sm font-semibold tracking-wide">
              Osteopathy Conditions
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
            Whole-Body Care <br />
            <span className="text-teal-300">Through Gentle Osteopathy</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            From cranial and visceral care to wellness and musculoskeletal balance — osteopathy
            treats the whole person, not just the symptom.
          </p>
        </div>
      </section>

      {/* Categories */}
      {osteopathyCategories.map((category, index) => (
        <section
          key={category.title}
          className={`py-16 md:py-20 ${index % 2 === 0 ? "bg-neutral-50" : "bg-white"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <ConditionCategorySection {...category} />
          </div>
        </section>
      ))}

      {/* Outcome disclaimer */}
      <section className="py-8 bg-neutral-50 border-t border-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed text-center">
            <span className="font-semibold text-neutral-600">A note on the timelines above:</span>{" "}
            Individual results vary. Treatment duration and outcomes depend on the patient&apos;s
            condition, diagnosis, severity, overall health, and response to care. The timeframes
            noted are general guides based on typical patient experience, not a guarantee of
            recovery or a fixed treatment schedule.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary-900 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Curious whether osteopathy is right for you?
          </h2>
          <p className="text-primary-100 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Talk to our team — we'll help you understand which approach best fits your body and
            recovery goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="btn-white text-base px-6 py-3.5 font-bold">
              <Phone size={18} /> Book Appointment
            </a>
            <Link
              to="/conditions/chiropractic"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-6 py-3.5 rounded-lg transition-all"
            >
              Explore Chiropractic <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/conditions/osteopathy")({
  head: () =>
    createSeoHead({
      title: "Osteopathy Conditions We Treat | Precision Chiropractic & Spine Clinic",
      description:
        "Osteopathy care for cranial, visceral, wellness, and musculoskeletal concerns — including cranial osteopathy, visceral care, stress management, and arthritis.",
      canonical: "/conditions/osteopathy",
      ogType: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Osteopathy Conditions",
        url: `${SITE.url}/conditions/osteopathy`,
      },
    }),
  component: OsteopathyConditionsPageRoute,
});
