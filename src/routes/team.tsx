import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link } from "@tanstack/react-router";
import {
  Phone,
  CalendarCheck,
  GraduationCap,
  Users2,
  Stethoscope,
  HeartHandshake,
  ArrowRight,
  Award,
} from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { doctors } from "../components/home/Doctors";
import { associates as associateClinicians } from "../data/associates";
import { SITE, CONTACT } from "../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const SITE_URL = SITE.url;

const supportTeam = [
  {
    role: "Rehabilitation Therapists",
    icon: Stethoscope,
    description:
      "Our physiotherapy and rehabilitation specialists guide patients through structured recovery programs — from pain relief to full return to activity.",
  },
  {
    role: "Clinical Support Staff",
    icon: HeartHandshake,
    description:
      "Warm, patient-first coordinators who manage your appointments, follow-ups, and ensure every visit is comfortable and on time.",
  },
];

const faqs = [
  {
    q: "Who is part of the Precision Chiropractic team?",
    a: "Our team is led by Dr. Utkarsh V. Aknurwar (Founder & Lead Chiropractor) and Dr. Dharmanshi R. Soni (Lead Physiotherapist & Wellness Coach). Under their guidance, our associate clinicians — Dr. Shilpesh Kamleshbhai Parekh, Dr. Smit Dilip Mali, Dr. Aanchal Anil Yadav, and Dr. Shivangi Verma — provide dedicated chiropractic and physiotherapy care, supported by rehabilitation therapists and clinical support staff.",
  },
  {
    q: "How experienced is the clinical team?",
    a: "Our lead clinicians bring over 10 and 7 years of specialized experience in chiropractic and physiotherapy respectively. They lead a wider team of associate clinicians and rehabilitation therapists trained in evidence-based, non-surgical spine and musculoskeletal care.",
  },
];

const allClinicians = [
  ...doctors.map((d) => ({ ...d, jobTitle: d.specialty, hasProfile: true })),
  ...associateClinicians.map((d) => ({
    ...d,
    jobTitle: d.title,
    hasProfile: true,
  })),
];

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const canonical = "/team";
const breadcrumbItems = [{ label: "About", path: "/about" }, { label: "Our Team" }];

const teamJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Precision Chiropractic & Spine Clinic",
    url: `${SITE_URL}${canonical}`,
    employee: allClinicians.map((d) => ({
      "@type": "Person",
      name: d.name,
      jobTitle: d.jobTitle,
      ...(d.hasProfile ? { url: `${SITE_URL}${d.path}` } : {}),
      image: d.photo,
    })),
  },
  buildBreadcrumbSchema(breadcrumbItems, SITE_URL),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

function TeamPageRoute() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="section-tag">Our Team</span>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-neutral-900 leading-tight mb-5">
            The People Behind Your <span className="text-primary-600">Recovery</span>
          </h1>
          <p className="section-subheading">
            Meet the chiropractors, physiotherapists and rehabilitation specialists at Precision
            Chiropractic &amp; Spine Clinic — a team built around one shared goal: helping every
            patient in Ahmedabad move without pain.
          </p>
        </div>
      </section>

      {/* AI-optimized summary */}
      <section className="py-8 bg-primary-50/60 border-y border-primary-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-neutral-700 leading-relaxed">
            The team at Precision Chiropractic &amp; Spine Clinic in Ahmedabad combines chiropractic
            expertise, musculoskeletal physiotherapy and rehabilitation under one roof. Led by
            founder Dr. Utkarsh V. Aknurwar and lead physiotherapist Dr. Dharmanshi R. Soni, our
            clinical team works together on every case — so patients move from accurate diagnosis to
            personalized treatment and long-term recovery without ever leaving the clinic.
          </p>
        </div>
      </section>

      {/* Lead Clinicians */}
      <section className="py-16 md:py-20 section-glow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-tag">Lead Clinicians</span>
            <h2 className="section-heading mb-4">Leading Your Care</h2>
            <p className="section-subheading">
              Our founders and lead clinicians set the clinical direction for every treatment plan,
              combining advanced training with years of hands-on experience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {doctors.map((d) => (
              <Link
                key={d.slug}
                to={d.path}
                className="card overflow-hidden group flex flex-col sm:flex-row"
              >
                <img
                  src={d.photo}
                  alt={d.name}
                  className="w-full sm:w-48 h-56 sm:h-auto object-cover flex-shrink-0"
                />
                <div className="p-6 flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={16} className="text-primary-600" />
                    <span className="text-primary-600 text-xs font-bold tracking-widest uppercase">
                      Lead Clinician
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-neutral-900 text-xl mb-1 group-hover:text-primary-600 transition-colors">
                    {d.name}
                  </h3>
                  <p className="text-primary-600 text-sm font-semibold mb-3">{d.specialty}</p>
                  <div className="flex items-center gap-2 text-neutral-500 text-xs mb-3">
                    <GraduationCap size={13} />
                    {d.qualification} · {d.experience}
                  </div>
                  <p className="text-neutral-500 text-sm leading-relaxed line-clamp-3">{d.intro}</p>
                  <span className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm mt-4 group-hover:gap-2 transition-all">
                    View Profile <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Associate Clinicians */}
      <section className="py-16 md:py-20 section-wash">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-tag">Clinical Team</span>
            <h2 className="section-heading mb-4">Associate Clinicians</h2>
            <p className="section-subheading">
              Working closely under our lead clinicians, our associate doctors deliver hands-on
              treatment, rehabilitation, and personalized care across every recovery journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {associateClinicians.map((d) => (
              <Link
                key={d.slug}
                to={d.path}
                id={d.slug}
                className="card overflow-hidden group flex flex-col sm:flex-row"
              >
                <img
                  src={d.photo}
                  alt={d.name}
                  className="w-full sm:w-48 h-56 sm:h-auto object-cover flex-shrink-0"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-neutral-900 text-xl mb-1 group-hover:text-primary-600 transition-colors">
                    {d.name}
                  </h3>
                  <p className="text-primary-600 text-sm font-semibold mb-3">{d.specialty}</p>
                  <div className="flex items-center gap-2 text-neutral-500 text-xs mb-3">
                    <GraduationCap size={13} />
                    {d.qualification}
                  </div>
                  <p className="text-neutral-500 text-sm leading-relaxed line-clamp-3">{d.intro}</p>
                  <span className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm mt-4 group-hover:gap-2 transition-all">
                    View Profile <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Support team */}
      <section className="py-16 md:py-20 section-tint">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-tag">Rehab &amp; Support Team</span>
            <h2 className="section-heading mb-4">Care That Never Stops at the Doctor</h2>
            <p className="section-subheading">
              Behind every recovery plan is a wider team of rehabilitation therapists and clinical
              support staff who make sure your care is complete and continuous.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {supportTeam.map(({ role, icon: Icon, description }) => (
              <div key={role} className="card p-8">
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-5">
                  <Icon size={26} className="text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-neutral-900 text-lg mb-3">{role}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <Link to="/about" className="card p-6 group">
              <Users2 size={22} className="text-primary-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 mb-1 group-hover:text-primary-600">
                About the Clinic
              </h4>
              <p className="text-neutral-500 text-sm">
                Our story, philosophy and approach to care.
              </p>
            </Link>
            <Link to="/services" className="card p-6 group">
              <Stethoscope size={22} className="text-primary-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 mb-1 group-hover:text-primary-600">
                Services
              </h4>
              <p className="text-neutral-500 text-sm">
                Chiropractic, physiotherapy &amp; rehab services.
              </p>
            </Link>
            <Link to="/conditions" className="card p-6 group">
              <HeartHandshake size={22} className="text-primary-600 mb-3" />
              <h4 className="font-semibold text-neutral-900 mb-1 group-hover:text-primary-600">
                Conditions
              </h4>
              <p className="text-neutral-500 text-sm">Conditions we diagnose and treat.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 section-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="section-tag">FAQs</span>
            <h2 className="section-heading">About Our Team</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="card p-6 group">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                  <h3 className="font-heading font-semibold text-neutral-900 text-base">{f.q}</h3>
                  <span className="text-primary-600 text-xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-neutral-500 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
            Meet Our Team In Person
          </h2>
          <p className="text-primary-200 text-lg mb-8">
            Book a consultation to meet the clinicians who will guide your recovery from day one.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="btn-white text-lg px-7 py-4 font-bold">
              <Phone size={20} /> Call Now — {PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-7 py-4 rounded-lg text-lg"
            >
              <CalendarCheck size={20} /> Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/team")({
  head: () =>
    createSeoHead({
      title: "Our Team | Chiropractors & Physiotherapists in Ahmedabad | Precision Chiropractic",
      description:
        "Meet the full team at Precision Chiropractic & Spine Clinic in Ahmedabad — led by Dr. Utkarsh V. Aknurwar and Dr. Dharmanshi R. Soni, supported by dedicated chiropractors and physiotherapists.",
      canonical: "/team",
      keywords:
        "chiropractic team Ahmedabad, physiotherapy team, spine care specialists Ahmedabad, Dr Utkarsh Aknurwar, Dr Dharmanshi Soni",
      jsonLd: teamJsonLd,
    }),
  component: TeamPageRoute,
});
