import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Phone,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Home as HomeIcon,
  Star,
  ShieldCheck,
} from "lucide-react";
import type { CoreService } from "@/data/service-details";
import { CONTACT } from "@/config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;

// Per-service hero imagery (Pexels — chiropractic/medical/spine themes)
const HERO_IMAGES: Record<string, string> = {
  "chiropractic-care":
    "https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=900",
  "pain-management":
    "https://images.pexels.com/photos/7108118/pexels-photo-7108118.jpeg?auto=compress&cs=tinysrgb&w=900",
  rehabilitation:
    "https://images.pexels.com/photos/6111616/pexels-photo-6111616.jpeg?auto=compress&cs=tinysrgb&w=900",
  "manual-therapy":
    "https://images.pexels.com/photos/6111603/pexels-photo-6111603.jpeg?auto=compress&cs=tinysrgb&w=900",
  assessment:
    "https://images.pexels.com/photos/7659874/pexels-photo-7659874.jpeg?auto=compress&cs=tinysrgb&w=900",
};

interface Props {
  service: CoreService;
  categoriesSlot?: ReactNode;
}

export default function ServiceDetailLayout({ service, categoriesSlot }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const Icon = service.icon;
  const heroImage =
    HERO_IMAGES[service.slug] ||
    "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=900";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      {/* Hero — matches homepage premium dark hero */}
      <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 hero-pattern" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-800/20 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 lg:py-24">
          {/* Breadcrumbs */}
          <nav
            className="flex items-center gap-2 text-sm text-primary-200/90 mb-8"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="flex items-center gap-1 hover:text-white">
              <HomeIcon size={14} /> Home
            </Link>
            <span className="text-primary-300/60">/</span>
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <span className="text-primary-300/60">/</span>
            <span className="text-white font-medium">{service.title}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                <Icon size={15} className="text-teal-300" />
                <span className="text-white/90 text-sm font-semibold tracking-wide">
                  {service.title}
                </span>
              </div>

              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
                {service.title}
                <br />
                <span className="text-teal-300">in Ahmedabad</span>
              </h1>

              <p className="text-primary-100 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                {service.hero}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a
                  href={`tel:${PHONE}`}
                  className="btn-white text-base px-6 py-3.5 font-bold shadow-hero"
                >
                  <Phone size={18} /> Book Appointment
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-6 py-3.5 rounded-lg transition-all"
                >
                  <CalendarCheck size={18} /> Contact Clinic
                </Link>
              </div>

              {/* Trust chips */}
              <div className="flex flex-wrap gap-4">
                {["Evidence-Based Protocols", "Certified Specialists", "Non-Surgical First"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-1.5 text-primary-200 text-sm">
                      <CheckCircle2 size={15} className="text-teal-400 flex-shrink-0" />
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Right image with floating cards */}
            <div className="relative lg:block">
              <div className="relative rounded-3xl overflow-hidden shadow-hero aspect-[4/5] max-h-[560px]">
                <img
                  src={heroImage}
                  alt={`${service.title} at Precision Chiropractic & Spine Clinic, Ahmedabad`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-primary-900/10 to-transparent" />
              </div>

              {/* Floating rating card */}
              <div className="absolute -top-4 -right-4 md:-right-6 bg-white rounded-2xl shadow-card-hover px-5 py-4 hidden sm:block">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="font-bold text-neutral-900 text-sm">5.0 / 5.0</div>
                <div className="text-neutral-500 text-xs">868 Google reviews</div>
              </div>

              {/* Floating trust card */}
              <div className="absolute -bottom-5 -left-4 md:-left-6 bg-white rounded-2xl shadow-card-hover px-5 py-4 flex items-center gap-3 hidden sm:flex">
                <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={20} className="text-teal-600" />
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 text-sm">Non-Surgical Care</div>
                  <div className="text-neutral-500 text-xs">Evidence-based &amp; personalized</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is this service? */}
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-white via-[#F8FBFF] to-white overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <span className="section-tag">What it is</span>
          <h2 className="section-heading mb-5">What is {service.title}?</h2>
          <p className="section-subheading">{service.what}</p>
        </div>
      </section>

      {/* Who can benefit */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-[#F8FBFF] via-primary-50/40 to-white overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <span className="section-tag">Who it's for</span>
            <h2 className="section-heading mb-4">Who Can Benefit</h2>
            <p className="section-subheading">
              {service.title} is especially effective for the following patients:
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.whoCanBenefit.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-card border border-primary-100/60"
              >
                <CheckCircle2 size={22} className="text-teal-600 flex-shrink-0 mt-0.5" />
                <span className="text-neutral-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content — Categories */}
      {categoriesSlot ? (
        categoriesSlot
      ) : (
        <section className="relative py-16 md:py-20 bg-white overflow-hidden">
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-12">
              <span className="section-tag">Full scope of care</span>
              <h2 className="section-heading mb-4">
                {service.categoriesLabel || `${service.title} — Full Scope`}
              </h2>
              <p className="section-subheading">
                Everything we offer under {service.title}, organized by clinical category.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {service.categories.map((cat) => (
                <div
                  key={cat.title}
                  className="bg-gradient-to-br from-white to-primary-50/40 border border-primary-100 rounded-2xl p-6 md:p-7 shadow-card hover:shadow-card-hover transition-all"
                >
                  <h3 className="font-heading font-bold text-lg text-primary-800 mb-4 pb-3 border-b border-primary-100">
                    {cat.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 bg-white text-neutral-700 text-sm px-3 py-1.5 rounded-full border border-neutral-200 hover:border-primary-300 hover:text-primary-700 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How the treatment works */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-[#F8FBFF] via-white to-primary-50/40 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <span className="section-tag">The process</span>
            <h2 className="section-heading mb-4">How the Treatment Works</h2>
            <p className="section-subheading">
              A structured, transparent process — you'll always know what's happening and why.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.howItWorks.map((step, i) => (
              <div
                key={step.title}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-primary-100/40 relative"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white font-heading font-bold flex items-center justify-center mb-4 shadow-md">
                  {i + 1}
                </div>
                <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-16 md:py-20 bg-white overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <span className="section-tag">Why it works</span>
            <h2 className="section-heading mb-4">Benefits of {service.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.benefits.map((b) => (
              <div
                key={b}
                className="flex items-start gap-3 p-5 rounded-xl bg-gradient-to-br from-teal-50 to-white border border-teal-100"
              >
                <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={18} />
                </div>
                <span className="text-neutral-800 leading-snug">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-[#F8FBFF] to-white overflow-hidden">
        <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="section-tag">Common questions</span>
            <h2 className="section-heading mb-3">FAQs — {service.title}</h2>
          </div>
          <div className="space-y-3">
            {service.faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="bg-white rounded-xl shadow-card overflow-hidden">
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
          <div className="text-center mt-10">
            <Link
              to="/patient-resources/faq"
              className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-800"
            >
              See all patient FAQs <ArrowRight size={16} />
            </Link>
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
            Ready to start your {service.title.toLowerCase()} journey?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Book a consultation with our team in South Bopal, Ahmedabad. We'll assess your condition
            and design a plan that actually works for you.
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
