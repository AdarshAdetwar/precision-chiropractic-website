import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link } from "@tanstack/react-router";
import { Bone, Waves, ArrowRight, ShieldCheck } from "lucide-react";
import { SITE } from "../config/site";

const quickPhrases = [
  { phrase: "My back hurts", path: "/conditions/chiropractic" },
  { phrase: "My neck feels stiff", path: "/conditions/chiropractic" },
  { phrase: "Pain shoots down my leg", path: "/conditions/chiropractic" },
  { phrase: "I get frequent headaches", path: "/conditions/chiropractic" },
  { phrase: "My digestion feels off", path: "/conditions/osteopathy" },
  { phrase: "I feel tense and can't relax", path: "/conditions/osteopathy" },
];

const overviewCards = [
  {
    title: "Chiropractic Conditions",
    description:
      "Spine, nerve, joint, and headache concerns treated through precision chiropractic adjustments and non-surgical care.",
    icon: Bone,
    path: "/conditions/chiropractic",
    accent: "from-primary-600 to-primary-800",
  },
  {
    title: "Osteopathy Conditions",
    description:
      "Cranial, visceral, wellness, and musculoskeletal concerns addressed through gentle, whole-body osteopathic care.",
    icon: Waves,
    path: "/conditions/osteopathy",
    accent: "from-teal-500 to-primary-700",
  },
];

function ConditionsPageRoute() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 hero-pattern" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-teal-300 text-sm font-semibold tracking-wide">
              Conditions Overview
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
            Care for the Conditions <br />
            <span className="text-teal-300">That Slow You Down</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            We treat a wide range of musculoskeletal, spinal, nerve, and whole-body concerns through
            two complementary approaches — chiropractic and osteopathy.
          </p>
        </div>
      </section>

      {/* Patient-language quick nav */}
      <section className="py-14 bg-white border-b border-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-neutral-500 text-sm font-semibold uppercase tracking-wide mb-5">
            Or just tell us how you feel
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {quickPhrases.map(({ phrase, path }) => (
              <Link
                key={phrase}
                to={path}
                className="inline-flex items-center gap-1.5 bg-primary-50 hover:bg-primary-100 border border-primary-100 text-primary-700 font-medium text-sm rounded-full px-4 py-2 transition-colors"
              >
                "{phrase}"
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Two premium cards */}
      <section className="py-20 md:py-24 section-glow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-tag">Choose Your Path</span>
            <h2 className="section-heading mb-4">Explore Conditions by Discipline</h2>
            <p className="section-subheading">
              Each discipline addresses different root causes. Explore the one that fits your
              concern — or ask us during your consultation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {overviewCards.map(({ title, description, icon: Icon, path, accent }) => (
              <Link
                key={path}
                to={path}
                className="group relative overflow-hidden rounded-3xl bg-white border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-8 md:p-10 flex flex-col"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent}`}
                  aria-hidden="true"
                />
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center mb-6 shadow-md`}
                >
                  <Icon size={30} className="text-white" />
                </div>
                <h3 className="font-heading font-bold text-neutral-900 text-2xl md:text-3xl mb-3">
                  {title}
                </h3>
                <p className="text-neutral-500 leading-relaxed mb-8 flex-1">{description}</p>
                <span className="inline-flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
                  Explore Conditions
                  <ArrowRight size={18} />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 flex items-center justify-center gap-2 text-neutral-500 text-sm">
            <ShieldCheck size={16} className="text-teal-600" />
            Non-surgical first. Evidence-based. Personalized to your body.
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/conditions/")({
  head: () =>
    createSeoHead({
      title: "Conditions We Treat | Precision Chiropractic & Spine Clinic",
      description:
        "Explore the full range of conditions we treat through chiropractic and osteopathy — spine, nerve, joint, cranial, visceral, and wellness care under one roof.",
      canonical: "/conditions",
      ogType: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Conditions We Treat",
        url: `${SITE.url}/conditions`,
      },
    }),
  component: ConditionsPageRoute,
});
