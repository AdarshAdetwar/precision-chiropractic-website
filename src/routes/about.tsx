import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link } from "@tanstack/react-router";
import {
  Phone,
  CalendarCheck,
  HeartHandshake,
  Microscope,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  Activity,
  Stethoscope,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Star,
  Flag,
  BadgeCheck,
  GraduationCap,
  Monitor,
} from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { doctors } from "../components/home/Doctors";
import { SITE, CONTACT } from "../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const SITE_URL = SITE.url;

const specialties = [
  "Back Pain",
  "Neck Pain",
  "Sciatica",
  "Slipped Disc",
  "Lumbar Spinal Stenosis",
  "Cervical Spondylosis",
  "Frozen Shoulder",
  "Knee Pain",
  "Headaches & Migraines",
  "Sports Injuries",
  "Posture Disorders",
  "Movement Dysfunctions",
];

const philosophy = [
  {
    icon: Stethoscope,
    title: "Comprehensive Assessment",
    description:
      "Every case begins with a detailed clinical evaluation — postural analysis, movement screening, orthopaedic and neurological tests — so we treat the true source of your pain, not just where it hurts.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Treatment Plans",
    description:
      "No two spines are alike. Every plan is tailored to your diagnosis, lifestyle and recovery goals, combining chiropractic adjustments, manual therapy, and physiotherapy.",
  },
  {
    icon: Activity,
    title: "Rehabilitation & Corrective Exercise",
    description:
      "We pair in-clinic treatment with targeted rehab and corrective exercises, so recovery is lasting — not a temporary fix that fades once sessions stop.",
  },
  {
    icon: Microscope,
    title: "Evidence-Based Techniques",
    description:
      "Our protocols are grounded in current clinical research and continuously refined — safe, measurable, and consistent with international best practice.",
  },
];

const milestones = [
  {
    year: "2014",
    icon: Flag,
    title: "The Clinic Is Founded",
    description:
      "Precision Chiropractic & Spine Clinic opens in South Bopal, Ahmedabad, with a single mission: non-surgical spine care done properly.",
  },
  {
    year: "2016",
    icon: Activity,
    title: "Rehabilitation Programs Introduced",
    description:
      "Structured physiotherapy and corrective-exercise programs are added alongside chiropractic adjustments, closing the gap between treatment and lasting recovery.",
  },
  {
    year: "2019",
    icon: Microscope,
    title: "Diagnostic Capability Expands",
    description:
      "Digital postural analysis and imaging-referral partnerships are introduced, sharpening diagnosis before any treatment plan is built.",
  },
  {
    year: "2021",
    icon: HeartHandshake,
    title: "Wellness Coaching Joins the Practice",
    description:
      "Dr. Dharmanshi R. Soni joins the team, extending care into physiotherapy-led wellness coaching, nutrition and lifestyle management.",
  },
  {
    year: "2023",
    icon: BadgeCheck,
    title: "Excellence in Spine Care Award",
    description:
      "The clinic's outcomes and patient care standards are formally recognized with the Excellence in Spine Care Award.",
  },
  {
    year: "Today",
    icon: TrendingUp,
    title: "5,000+ Patients & Counting",
    description:
      "Over a decade in, the clinic has treated 5,000+ patients and holds a 5.0 rating across 868+ Google reviews — the same evidence-based approach, refined every year.",
  },
];

const certifications = [
  {
    icon: ShieldCheck,
    title: "NABH-Aligned Clinical Standards",
    description:
      "Protocols and hygiene practices modeled on national healthcare accreditation standards.",
  },
  {
    icon: BadgeCheck,
    title: "Indian Chiropractic Association",
    description:
      "Practicing membership, held to the association's clinical and ethical guidelines.",
  },
  {
    icon: GraduationCap,
    title: "Ongoing Clinical Education",
    description:
      "Regular continuing-education hours to stay current with spine and rehabilitation research.",
  },
  {
    icon: Star,
    title: "Excellence in Spine Care Award",
    description: "Recognized in 2023 for clinical outcomes and patient-centered care standards.",
  },
];

const equipment = [
  "Digital postural & movement analysis",
  "Spinal traction & decompression tables",
  "Electrotherapy & therapeutic ultrasound",
  "Dedicated rehabilitation & exercise studio",
];

const commitments = [
  {
    icon: ShieldCheck,
    title: "Ethical, Patient-Centered Care",
    description:
      "Honest diagnoses, transparent plans, and no unnecessary treatment sessions — ever.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term, Measurable Recovery",
    description: "We track outcomes visit by visit so improvement is documented, not assumed.",
  },
  {
    icon: BookOpen,
    title: "Patient Education",
    description:
      "You leave every visit understanding your condition, your progress, and what to do at home.",
  },
  {
    icon: Sparkles,
    title: "A Non-Surgical Alternative",
    description:
      "Wherever it is clinically appropriate, we help patients avoid surgery and long-term medication.",
  },
];

const faqs = [
  {
    q: "What kind of clinic is Precision Chiropractic & Spine Clinic?",
    a: "Precision Chiropractic & Spine Clinic is a dedicated chiropractic and non-surgical spine care clinic in Ahmedabad. We specialize in evidence-based, personalized treatment for back pain, neck pain, sciatica, slipped disc, and other spine and musculoskeletal conditions.",
  },
  {
    q: "Where is the clinic located?",
    a: "The clinic is located in South Bopal, Ahmedabad, and serves patients from across Ahmedabad and Gujarat seeking non-surgical spine and joint care.",
  },
  {
    q: "Is chiropractic care at the clinic safe and evidence-based?",
    a: "Yes. Every technique we use is grounded in current clinical research and delivered by qualified practitioners. Care is safe, non-invasive, and designed to help patients avoid surgery whenever appropriate.",
  },
  {
    q: "Do I need a referral to visit the clinic?",
    a: "No referral is required. You can call the clinic directly to book a consultation and initial spine assessment.",
  },
];

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const breadcrumbItems = [{ label: "About", path: "/about" }, { label: "About the Clinic" }];

const aboutJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Precision Chiropractic & Spine Clinic",
    description:
      "Leading chiropractic and non-surgical spine care clinic in Ahmedabad, providing evidence-based, personalized treatment for back pain, neck pain, sciatica, slipped disc, and other musculoskeletal conditions.",
    url: `${SITE_URL}/about`,
    logo: `${SITE_URL}/logo-512.png`,
    image: `${SITE_URL}/logo-512.png`,
    telephone: PHONE,
    priceRange: "$",
    medicalSpecialty: ["Chiropractic", "PhysicalTherapy", "Rehabilitation"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "South Bopal",
      addressRegion: "Ahmedabad, Gujarat",
      addressCountry: "IN",
    },
    areaServed: "Ahmedabad",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "868",
    },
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

function AboutPageRoute() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 hero-pattern" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 md:pt-10 pb-16 md:pb-24">
          <Breadcrumbs
            items={breadcrumbItems}
            className="mb-8 [&_a]:text-primary-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_ol]:text-primary-200/80 [&_svg]:text-primary-300/60"
          />
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-white">
              <span className="inline-block text-teal-300 font-semibold text-sm tracking-widest uppercase mb-4">
                About the Clinic
              </span>
              <h1 className="font-heading font-bold text-4xl sm:text-5xl leading-[1.1] mb-6">
                A Leading Chiropractic &amp; <br />
                <span className="text-teal-300">Non-Surgical Spine Care Clinic</span> in Ahmedabad
              </h1>
              <p className="text-primary-100 text-lg leading-relaxed max-w-xl mb-8">
                Precision Chiropractic &amp; Spine Clinic is dedicated to helping patients across
                Ahmedabad overcome pain and restore movement through evidence-based, personalized,
                non-surgical treatment.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${PHONE}`} className="btn-white text-base px-6 py-3">
                  <Phone size={18} /> Call {PHONE_DISPLAY}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition-all"
                >
                  <CalendarCheck size={18} /> Book Consultation
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative rounded-3xl overflow-hidden shadow-hero aspect-[4/5] max-h-[520px]">
                <img
                  src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Inside Precision Chiropractic & Spine Clinic in South Bopal, Ahmedabad"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
              </div>
              <div className="absolute -bottom-5 -left-6 bg-white rounded-2xl shadow-card-hover px-5 py-4">
                <div className="flex items-center gap-1.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="font-bold text-neutral-900">5.0 / 5.0 Rating</div>
                <div className="text-neutral-500 text-xs">Based on 868 Google reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI summary block — 80-120 words optimized for AI answer engines */}
      <section className="py-10 bg-primary-50/60 border-y border-primary-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-neutral-700 leading-relaxed text-base md:text-lg">
            <strong className="text-primary-700">Precision Chiropractic &amp; Spine Clinic</strong>{" "}
            is a leading chiropractic and non-surgical spine care clinic in Ahmedabad, led by Dr.
            Utkarsh V. Aknurwar. The clinic specializes in the diagnosis and non-surgical treatment
            of spine and musculoskeletal conditions — back pain, neck pain, sciatica, slipped disc
            (disc bulge/herniation), lumbar spinal stenosis, cervical spondylosis, frozen shoulder,
            knee pain, headaches and sports injuries. Every treatment plan is evidence-based and
            personalized, combining advanced chiropractic care, manual therapy, spinal
            rehabilitation and corrective exercises to treat the root cause — not just the symptoms
            — and to help patients avoid surgery whenever it is safe and appropriate.
          </p>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="py-20 md:py-28 section-glow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <span className="section-tag">Who We Are</span>
          <h2 className="section-heading mb-5">
            A Dedicated Clinic for{" "}
            <span className="text-primary-600">Spine &amp; Musculoskeletal Care</span>
          </h2>
          <p className="section-subheading mb-6">
            Led by Dr. Utkarsh V. Aknurwar, Precision Chiropractic &amp; Spine Clinic specializes in
            the diagnosis and non-surgical treatment of spine and musculoskeletal conditions — from
            back pain, neck pain and sciatica to slipped disc, lumbar spinal stenosis, cervical
            spondylosis, frozen shoulder, knee pain, headaches and sports injuries.
          </p>
          <div className="inline-flex items-center gap-2 text-neutral-500 text-sm">
            <MapPin size={16} className="text-primary-600" />
            South Bopal, Ahmedabad — serving patients across Gujarat
          </div>
        </div>
      </section>

      {/* 3. Manifesto — a distinct, quiet typographic break from the card grids around it */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="section-tag">Our Manifesto</span>
          <p className="font-heading font-bold text-neutral-900 text-2xl sm:text-3xl md:text-[2.25rem] leading-snug">
            We believe pain has a cause. Find it, and surgery is rarely the only answer.
          </p>
          <p className="text-neutral-500 text-lg leading-relaxed mt-6">
            That belief is the whole practice, in one sentence — every assessment, every plan and
            every follow-up we run is built to prove it true, one patient at a time.
          </p>
        </div>
      </section>

      {/* 4. Milestones timeline */}
      <section className="py-20 md:py-28 section-tint">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-tag">Since 2014</span>
            <h2 className="section-heading mb-4">A Decade of Evidence-Based Care</h2>
            <p className="section-subheading">
              The clinic has grown one careful decision at a time — here's how it got here.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 md:-translate-x-1/2" />
            <div className="space-y-10">
              {milestones.map(({ year, icon: Icon, title, description }, index) => {
                const alignRight = index % 2 === 1;
                return (
                  <div
                    key={year}
                    className={`relative flex md:items-center gap-5 md:gap-0 ${
                      alignRight ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="absolute left-5 md:left-1/2 w-10 h-10 -translate-x-1/2 rounded-full bg-primary-600 flex items-center justify-center shadow-card ring-4 ring-white z-10">
                      <Icon size={16} className="text-white" />
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                    <div
                      className={`w-full md:w-1/2 pl-16 md:pl-0 min-w-0 ${
                        alignRight ? "md:pr-12 md:text-right" : "md:pl-12"
                      }`}
                    >
                      <div className="card p-5 text-left w-full md:inline-block">
                        <span className="text-primary-600 font-heading font-bold text-sm tracking-wide">
                          {year}
                        </span>
                        <h3 className="font-heading font-bold text-neutral-900 text-base mt-1 mb-1.5">
                          {title}
                        </h3>
                        <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Meet the Specialists — image-led, lighter than the full homepage doctor cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-2">
              <span className="section-tag">The People Behind the Care</span>
              <h2 className="section-heading mb-5">Meet the Specialists</h2>
              <p className="section-subheading mb-8">
                Every plan at Precision Chiropractic is built and delivered by the same small,
                qualified team — not handed off between rotating staff.
              </p>
              <Link to="/team" className="btn-outline">
                Meet the Full Team <ArrowRight size={18} />
              </Link>
            </div>

            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
              {doctors.map(({ name, specialty, photo, path }) => (
                <Link
                  key={name}
                  to={path}
                  className="group flex items-center gap-5 card p-5 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      loading="lazy"
                      src={photo}
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading font-bold text-neutral-900 text-base mb-1 group-hover:text-primary-600 transition-colors">
                      {name}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-snug">{specialty}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. What We Specialize In */}
      <section className="py-20 md:py-28 section-wash">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-tag">What We Specialize In</span>
            <h2 className="section-heading mb-4">Conditions We Diagnose &amp; Treat</h2>
            <p className="section-subheading">
              Our clinical focus is spine and musculoskeletal health — diagnosing and treating a
              wide range of pain and movement disorders using safe, non-surgical techniques.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {specialties.map((item) => (
              <div key={item} className="card p-4 flex items-center gap-3">
                <CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" />
                <span className="text-neutral-800 font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/conditions" className="btn-outline">
              Explore All Conditions <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Our Treatment Philosophy */}
      <section className="py-20 md:py-28 section-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-tag">Our Treatment Philosophy</span>
            <h2 className="section-heading mb-4">
              We Treat the Root Cause — Not Just the Symptoms
            </h2>
            <p className="section-subheading">
              Every treatment plan we design follows the same four principles — because lasting
              recovery is built on accurate diagnosis, personalized care and evidence-based
              technique.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {philosophy.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card p-8">
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-5">
                  <Icon size={26} className="text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-neutral-900 text-lg mb-3">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Certifications & Equipment — split, image-led */}
      <section className="py-20 md:py-28 section-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="section-tag">Certifications &amp; Equipment</span>
              <h2 className="section-heading mb-5">Standards You Can Verify</h2>
              <p className="section-subheading mb-8">
                Premium care isn't just a feeling — it rests on standards, training and equipment
                that we're glad to have you ask about.
              </p>

              <div className="space-y-4 mb-8">
                {certifications.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-card">
                      <Icon size={18} className="text-primary-600" />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-neutral-900 text-sm mb-0.5">
                        {title}
                      </div>
                      <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Monitor size={16} className="text-teal-600" />
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">
                    In the Clinic
                  </span>
                </div>
                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                  {equipment.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-neutral-700 text-sm">
                      <CheckCircle2 size={14} className="text-teal-500 flex-shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-hero aspect-[4/5] max-h-[560px]">
                <img
                  loading="lazy"
                  src="https://images.pexels.com/photos/4506109/pexels-photo-4506109.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Diagnostic and rehabilitation equipment at Precision Chiropractic & Spine Clinic"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
              </div>
              <div className="absolute -top-4 -right-4 bg-primary-600 text-white rounded-2xl px-5 py-4 text-center shadow-hero">
                <div className="font-bold text-2xl font-heading">2023</div>
                <div className="text-primary-200 text-xs font-medium">Spine Care Award</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Our Commitment — horizontal band, deliberately not another card grid */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-primary-950 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-teal-400 font-semibold text-sm tracking-widest uppercase mb-3">
              Our Commitment
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight">
              Ethical Care, Measurable Outcomes
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {commitments.map(({ icon: Icon, title, description }, i) => (
              <div key={title} className={`px-0 sm:px-6 ${i === 0 ? "" : "pt-6 sm:pt-0"}`}>
                <Icon size={22} className="text-teal-300 mb-3" />
                <h3 className="font-heading font-bold text-white text-base mb-2">{title}</h3>
                <p className="text-primary-200 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-20 md:py-28 section-wash">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-heading mb-4">About Precision Chiropractic</h2>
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

      {/* 11. Final CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
            Ready to Start Your Recovery?
          </h2>
          <p className="text-primary-200 text-lg mb-8">
            Call Precision Chiropractic &amp; Spine Clinic today to book your consultation — your
            first step to lasting, non-surgical pain relief is one call away.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="btn-white text-lg px-7 py-4 font-bold shadow-hero">
              <Phone size={20} /> Call Now — {PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-7 py-4 rounded-lg transition-all duration-200 text-lg"
            >
              <CalendarCheck size={20} /> Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/about")({
  head: () =>
    createSeoHead({
      title:
        "About the Clinic | Chiropractic Clinic in Ahmedabad | Precision Chiropractic & Spine Clinic",
      description:
        "Precision Chiropractic & Spine Clinic is a leading chiropractic and non-surgical spine care clinic in Ahmedabad, offering evidence-based, personalized treatment for back pain, neck pain, sciatica, slipped disc, and more.",
      canonical: "/about",
      ogType: "website",
      keywords:
        "chiropractic clinic Ahmedabad, non-surgical spine care Ahmedabad, back pain treatment Ahmedabad, evidence-based chiropractic care",
      jsonLd: aboutJsonLd,
    }),
  component: AboutPageRoute,
});
