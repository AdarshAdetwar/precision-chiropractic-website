import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  CalendarCheck,
  ArrowRight,
  ChevronDown,
  MessageSquare,
  ClipboardList,
  Stethoscope,
  TrendingUp,
  ShieldCheck,
  UserCheck,
  HeartHandshake,
  Sparkles,
  Microscope,
  Hand,
  Syringe,
  CircleDot,
  HandMetal,
  Waves,
  Layers,
  Move,
  Ruler,
  Home as HomeIcon,
} from "lucide-react";
import { coreServices } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { CONTACT } from "@/config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;

const timelineSteps = [
  {
    icon: MessageSquare,
    title: "Initial Consultation",
    description:
      "A detailed conversation about your symptoms, history, and goals — so we understand the full picture.",
  },
  {
    icon: ClipboardList,
    title: "Comprehensive Assessment",
    description:
      "Physical, postural, and functional evaluation to identify the root cause of your condition.",
  },
  {
    icon: Stethoscope,
    title: "Personalized Treatment",
    description:
      "A treatment plan tailored to your body, condition, and recovery timeline — no cookie-cutter care.",
  },
  {
    icon: TrendingUp,
    title: "Recovery & Prevention",
    description:
      "Ongoing follow-up, corrective exercises, and lifestyle guidance to prevent recurrence.",
  },
];

const commonConditions = [
  "Back Pain",
  "Lower Back Pain",
  "Neck Pain",
  "Slipped Disc",
  "Sciatica",
  "Cervical Spondylosis",
  "Lumbar Spondylosis",
  "Pinched Nerve",
  "Herniated Disc",
  "Cervical Radiculopathy",
  "Lumbar Radiculopathy",
  "Facet Joint Syndrome",
  "SI Joint Dysfunction",
  "Spinal Stenosis",
  "Scoliosis",
  "Postural Imbalance",
  "Tension Headaches",
  "Migraines",
  "TMJ Disorder",
  "Chronic Back Pain",
  "Shoulder Pain",
  "Knee Pain",
  "Joint Stiffness",
  "Occupational Strain",
];

const techniques = [
  { icon: Hand, name: "Manual Adjustment" },
  { icon: Syringe, name: "Dry Needling" },
  { icon: CircleDot, name: "Cupping Therapy" },
  { icon: HandMetal, name: "Myofascial Release" },
  { icon: Waves, name: "IASTM" },
  { icon: Layers, name: "Spinal Mobilization" },
  { icon: Move, name: "Neural Tissue Release" },
  { icon: Sparkles, name: "Cranial Osteopathy" },
  { icon: Microscope, name: "Visceral Osteopathy" },
  { icon: Ruler, name: "Posture Correction" },
  { icon: TrendingUp, name: "Corrective Exercise" },
  { icon: Stethoscope, name: "Gait Training" },
];

const whyChoose = [
  {
    icon: UserCheck,
    title: "Doctor-Led Care",
    description:
      "Every plan is designed and supervised by experienced chiropractors and physiotherapists.",
  },
  {
    icon: Microscope,
    title: "Evidence-Based",
    description: "Modern, research-backed techniques — no gimmicks, no shortcuts, no hype.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Plans",
    description: "Treatment tailored to your body, lifestyle, and recovery timeline.",
  },
  {
    icon: ShieldCheck,
    title: "Non-Surgical First",
    description:
      "We help many patients avoid surgery through conservative, hands-on care, when clinically appropriate.",
  },
];

const overviewFaqs = [
  {
    q: "Which service is right for me?",
    a: "It depends on your condition and stage of pain. Most patients begin with an Assessment, and from there we recommend the mix of Chiropractic Care, Pain Management, Manual Therapy, or Rehabilitation that fits your specific diagnosis.",
  },
  {
    q: "Do I need a referral to book?",
    a: "No referral is required. You can book directly with our team; we'll coordinate with your doctor when appropriate.",
  },
  {
    q: "Will treatment be painful?",
    a: "Our techniques are gentle and controlled. Many patients report feeling comfortable during and after sessions, though sensations can vary from person to person and by treatment type.",
  },
  {
    q: "Are your services suitable for elderly patients?",
    a: "Yes. We adapt every technique — from soft-tissue therapy to spinal mobilization — to be safe and effective for older adults.",
  },
];

function ServicesOverviewPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: overviewFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-20 bg-gradient-to-br from-primary-50 via-white to-teal-50 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            className="flex items-center gap-2 text-sm text-neutral-500 mb-6"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="flex items-center gap-1 hover:text-primary-600">
              <HomeIcon size={14} /> Home
            </Link>
            <span>/</span>
            <span className="text-neutral-800 font-medium">Services</span>
          </nav>
          <div className="max-w-3xl">
            <span className="section-tag">Our Services</span>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-neutral-900 leading-tight mb-5">
              Complete Non-Surgical Spine, Pain &amp; Movement Care
            </h1>
            <p className="text-neutral-600 text-lg md:text-xl leading-relaxed mb-8">
              From precise chiropractic adjustments to advanced manual therapy and structured
              rehabilitation, our services are designed to treat the root cause of your pain — not
              just the symptoms. Everything happens under one roof in South Bopal, Ahmedabad.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={`tel:${PHONE}`} className="btn-primary">
                <Phone size={18} /> Book Appointment
              </a>
              <Link to="/contact" className="btn-outline">
                <CalendarCheck size={18} /> Visit the Clinic
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="section-tag">Whole-body approach</span>
          <h2 className="section-heading mb-5">
            Personalized, Evidence-Based Care for Every Stage of Recovery
          </h2>
          <p className="section-subheading">
            Every patient is different — and every treatment plan should be too. We combine
            chiropractic care, pain management, rehabilitation, manual therapy, and detailed
            clinical assessment to build a plan around your body, condition, and goals.
          </p>
        </div>
      </section>

      {/* Our Core Services — 5 cards */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-tag">Our Core Services</span>
            <h2 className="section-heading mb-3">Five Pillars of Care</h2>
            <p className="section-subheading">
              Explore each service to understand what it treats, how it works, and who it's for.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.slug}
                  className="group bg-white rounded-2xl p-6 md:p-7 shadow-card hover:shadow-card-hover transition-all border border-neutral-100 flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-5 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-neutral-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-neutral-500 leading-relaxed mb-6 flex-1">{s.short}</p>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-800"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Help You Recover — Timeline */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-tag">Our process</span>
            <h2 className="section-heading mb-3">How We Help You Recover</h2>
            <p className="section-subheading">
              Four clear steps — designed so you always know what's next.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {timelineSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative bg-gradient-to-br from-white to-primary-50/40 border border-primary-100 rounded-2xl p-6"
                >
                  <div className="absolute -top-4 left-6 bg-primary-600 text-white text-sm font-bold w-8 h-8 rounded-lg flex items-center justify-center">
                    {i + 1}
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-primary-600 text-white flex items-center justify-center mb-4 mt-2">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conditions We Commonly Treat */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="section-tag">What we treat</span>
            <h2 className="section-heading mb-3">Conditions We Commonly Treat</h2>
            <p className="section-subheading">
              A snapshot of the most common conditions our patients come to us with.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            {commonConditions.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-2 bg-white text-neutral-700 text-sm px-4 py-2 rounded-full border border-neutral-200 shadow-sm hover:border-primary-300 hover:text-primary-700 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                {c}
              </span>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/conditions"
              className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-800"
            >
              Explore all conditions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Treatment Techniques We Use */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="section-tag">The toolkit</span>
            <h2 className="section-heading mb-3">Treatment Techniques We Use</h2>
            <p className="section-subheading">
              A comprehensive range of modern chiropractic, osteopathic, and manual therapy
              techniques.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {techniques.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.name}
                  className="flex items-center gap-3 bg-neutral-50 hover:bg-primary-50 border border-neutral-200 hover:border-primary-300 rounded-xl p-4 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white text-primary-600 flex items-center justify-center flex-shrink-0 border border-primary-100">
                    <Icon size={18} />
                  </div>
                  <span className="font-medium text-neutral-800 text-sm">{t.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Precision */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary-50 via-white to-teal-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-tag">Why Precision</span>
            <h2 className="section-heading mb-3">Why Choose Precision</h2>
            <p className="section-subheading">
              A clinic built on clinical rigour, patient trust, and long-term outcomes.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChoose.map((w) => {
              const Icon = w.icon;
              return (
                <div key={w.title} className="bg-white rounded-2xl p-6 shadow-card">
                  <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">
                    {w.title}
                  </h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{w.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="section-tag">Common questions</span>
            <h2 className="section-heading mb-3">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {overviewFaqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="bg-neutral-50 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between text-left px-5 py-4 gap-4"
                  >
                    <span className="font-heading font-semibold text-neutral-900">{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className={`text-primary-600 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-neutral-600 leading-relaxed">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed text-center mt-10 pt-8 border-t border-neutral-100">
            Individual results vary. Treatment duration and outcomes depend on the patient&apos;s
            condition, diagnosis, and response to care.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Ready to feel better? Book your appointment today.
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Visit us in South Bopal, Ahmedabad — or call to discuss your condition with our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="btn-white">
              <Phone size={18} /> Call {PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold px-6 py-3 rounded-lg transition-all"
            >
              <CalendarCheck size={18} /> Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/services/")({
  head: () =>
    createSeoHead({
      title: "Our Services | Chiropractic, Pain Management & Rehab in Ahmedabad",
      description:
        "Explore chiropractic care, pain management, rehabilitation, manual therapy, and clinical assessment at Precision Chiropractic & Spine Clinic in South Bopal, Ahmedabad.",
      canonical: "/services",
      ogType: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [],
      },
    }),
  component: ServicesOverviewPage,
});
