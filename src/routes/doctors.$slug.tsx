import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link, useParams, Navigate } from "@tanstack/react-router";
import {
  Phone,
  CalendarCheck,
  GraduationCap,
  Award,
  MapPin,
  Star,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { doctors } from "../components/home/Doctors";
import { associates } from "../data/associates";
import { SITE, CONTACT } from "../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const SITE_URL = SITE.url;

interface DoctorProfile {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  role: string;
  bio: string[];
  focuses: string[];
  credentials: string[];
  approach: string;
  faqs: { q: string; a: string }[];
}

const profiles: Record<string, DoctorProfile> = {
  "dr-utkarsh-aknurwar": {
    slug: "dr-utkarsh-aknurwar",
    seoTitle:
      "Dr. Utkarsh V. Aknurwar — Chiropractor, Osteopath & Spine Rehab Specialist in Ahmedabad",
    seoDescription:
      "Meet Dr. Utkarsh V. Aknurwar — Chiropractor, Osteopath, Physiotherapist and Spine Rehabilitation Specialist in Ahmedabad. Founder of Precision Chiropractic & Spine Clinic and developer of the Advanced Non-Surgical Osteopractic Approach for evidence-based, non-surgical treatment of back pain, sciatica, slipped disc and spine disorders.",
    role: "Founder — Chiropractor, Osteopath & Spine Rehab Specialist",
    bio: [
      "Dr. Utkarsh V. Aknurwar is a Chiropractor, Osteopath, Physiotherapist and Spine Rehabilitation Specialist dedicated to providing evidence-based, non-surgical care for patients with spine and musculoskeletal disorders.",
      "He is the founder of Precision Chiropractic & Spine Clinic and the developer of the Advanced Non-Surgical Osteopractic Approach — a comprehensive treatment philosophy focused on helping patients recover from pain and dysfunction without surgery whenever appropriate.",
      "Alongside his clinical practice, Dr. Utkarsh is actively involved in academic research. He has submitted three research papers related to spine disorders and is currently pursuing a PhD with a focus on spine research. He also collaborates as a co-researcher on multiple research projects, reflecting his commitment to advancing evidence-based spine care and continually improving patient outcomes.",
      "Dr. Utkarsh believes every patient deserves a thorough evaluation, an individualized treatment plan and compassionate care. His mission is to help people regain mobility, reduce pain, improve their quality of life and return to the activities they love through safe, ethical and scientifically informed non-surgical treatment.",
    ],
    focuses: [
      "Back Pain & Neck Pain",
      "Sciatica & Slipped Disc",
      "Lumbar Spinal Stenosis",
      "Cervical Spondylosis",
      "Headaches",
      "Sports Injuries",
      "Spinal Rehabilitation",
      "Corrective Exercise & Patient Education",
    ],
    credentials: [
      "Post Graduate Diploma in Osteopathy — Osteopathic College of Ontario, Canada",
      "Master of Osteopathy (M.Ost) — Desh Bhagat University (DBU), Punjab, India",
      "Certified Practitioner in Chiropractic & Osteopathic Techniques — USA",
      "Certificate in Advanced Spine Manipulative Treatment",
      "Bachelor of Physiotherapy (BPT) — Parul University, Gujarat, India",
      "PhD Candidate — Spine Research",
    ],
    approach:
      "Dr. Utkarsh developed the Advanced Non-Surgical Osteopractic Approach — integrating chiropractic care, osteopathic principles, manual therapy, spinal rehabilitation, corrective exercise and patient education. Every plan begins with a thorough assessment to identify the underlying cause of pain, then combines these disciplines to restore function and long-term recovery without surgery whenever it is safe and appropriate.",
    faqs: [
      {
        q: "What conditions does Dr. Utkarsh Aknurwar treat?",
        a: "Dr. Utkarsh treats back pain, neck pain, sciatica, slipped disc, lumbar spinal stenosis, cervical spondylosis, headaches, sports injuries and other spine and joint disorders using chiropractic, osteopathic and non-surgical rehabilitation techniques.",
      },
      {
        q: "What is the Advanced Non-Surgical Osteopractic Approach?",
        a: "It is a comprehensive treatment philosophy developed by Dr. Utkarsh that integrates chiropractic care, osteopathy, manual therapy, spinal rehabilitation, corrective exercise and patient education — helping patients recover from pain and dysfunction without surgery whenever appropriate.",
      },
      {
        q: "How can I book an appointment with Dr. Utkarsh?",
        a: `You can book a consultation by calling Precision Chiropractic & Spine Clinic at ${PHONE_DISPLAY} or visiting the clinic in South Bopal, Ahmedabad.`,
      },
    ],
  },
  "dr-dharmanshi-soni": {
    slug: "dr-dharmanshi-soni",
    seoTitle:
      "Dr. Dharmanshi R. Soni — Physiotherapist & Wellness Coach in Ahmedabad | Precision Chiropractic & Spine Clinic",
    seoDescription:
      "Meet Dr. Dharmanshi R. Soni — Physiotherapist and Wellness Coach at Precision Chiropractic & Spine Clinic, Ahmedabad. Evidence-based rehabilitation, movement, and general lifestyle and nutrition guidance to support patients' overall wellbeing alongside their medical care.",
    role: "Physiotherapist & Wellness Coach",
    bio: [
      "Dr. Dharmanshi R. Soni is a Physiotherapist and Wellness Coach dedicated to helping individuals achieve better health through evidence-based rehabilitation, lifestyle modification and preventive healthcare. She believes lasting wellness comes from addressing the root cause of health problems through personalized care and sustainable lifestyle changes.",
      "She specializes in the rehabilitation of spine and musculoskeletal conditions — including back pain, neck pain, sciatica, postural disorders, joint pain and movement dysfunction — and designs individualized programs that reduce pain, restore mobility, improve strength and prevent future injuries.",
      "In addition to physiotherapy, Dr. Dharmanshi provides general nutrition and lifestyle guidance, helping patients work toward healthier eating habits and sustainable, long-term habit change. She also offers lifestyle coaching to support patients in improving their overall health and well-being.",
      "For patients managing lifestyle-related conditions, Dr. Dharmanshi offers general lifestyle support — including guidance on balanced nutrition, physical activity, stress management, sleep, and long-term healthy habits — designed to complement, not replace, care from the patient's treating physician.",
    ],
    focuses: [
      "Spine & Musculoskeletal Rehabilitation",
      "Postural Correction",
      "Joint Pain & Movement Dysfunction",
      "General Nutrition & Lifestyle Guidance",
      "Lifestyle Coaching",
      "Movement & Activity Support for Lifestyle-Related Conditions",
    ],
    credentials: [
      "Qualified Physiotherapist",
      "Certified Wellness Coach",
      "7+ years of clinical experience in physiotherapy, rehabilitation and lifestyle medicine",
      "Lead Physiotherapist & Wellness Coach — Precision Chiropractic & Spine Clinic, Ahmedabad",
    ],
    approach:
      "Dr. Dharmanshi takes a compassionate, patient-centered approach — combining evidence-based physiotherapy with nutrition guidance, weight management and lifestyle coaching. Every plan is designed to address the root cause of the problem and empower patients with the knowledge, guidance and support needed to achieve optimal health and maintain lifelong wellness.",
    faqs: [
      {
        q: "What conditions does Dr. Dharmanshi Soni treat?",
        a: "Dr. Dharmanshi treats back pain, neck pain, sciatica, postural disorders, joint pain and movement dysfunction, and offers general nutrition, lifestyle, and movement guidance for patients managing lifestyle-related conditions — always alongside, not in place of, care from the patient's treating physician.",
      },
      {
        q: "Does Dr. Dharmanshi offer weight loss and nutrition guidance?",
        a: "Yes. Dr. Dharmanshi offers general nutrition and lifestyle guidance, helping patients adopt healthier eating habits and work toward sustainable, long-term change alongside lifestyle coaching.",
      },
      {
        q: "How can I book a consultation with Dr. Dharmanshi?",
        a: `Call Precision Chiropractic & Spine Clinic at ${PHONE_DISPLAY} or visit the clinic in South Bopal, Ahmedabad to book a consultation with Dr. Dharmanshi.`,
      },
    ],
  },
};

/**
 * Resolves a route slug to its doctor + profile data. Shared by the page
 * component (via useParams) and Route.head() (via the params argument) so
 * both render from the exact same data — and so head() can build the full
 * JSON-LD without needing component state it can't otherwise see.
 */
function resolveDoctor(slug: string) {
  const lead = doctors.find((d) => d.slug === slug);
  const leadProfile = profiles[slug];
  const associate = associates.find((a) => a.slug === slug);

  const doctor = lead
    ? lead
    : associate
      ? {
          slug: associate.slug,
          name: associate.name,
          qualification: associate.qualification,
          experience: associate.experience,
          rating: associate.rating,
          intro: associate.intro,
          photo: associate.photo,
          path: associate.path,
          specialty: associate.specialty,
        }
      : null;

  const profile: DoctorProfile | undefined = leadProfile
    ? leadProfile
    : associate
      ? {
          slug: associate.slug,
          seoTitle: associate.seoTitle,
          seoDescription: associate.seoDescription,
          role: associate.role,
          bio: associate.bio,
          focuses: associate.focuses,
          credentials: associate.credentials,
          approach: associate.approach,
          faqs: associate.faqs,
        }
      : undefined;

  if (!doctor || !profile) return null;
  return { doctor, profile };
}

/** Builds the Person + BreadcrumbList + FAQPage JSON-LD for a resolved doctor. */
function buildDoctorJsonLd(
  slug: string,
  doctor: NonNullable<ReturnType<typeof resolveDoctor>>["doctor"],
  profile: DoctorProfile,
) {
  const canonical = `/doctors/${slug}`;
  const breadcrumbItems = [{ label: "About", path: "/about" }, { label: doctor.name }];

  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: doctor.name,
      jobTitle: profile.role,
      description: profile.seoDescription,
      image: doctor.photo,
      url: `${SITE_URL}${canonical}`,
      worksFor: {
        "@type": "MedicalClinic",
        name: "Precision Chiropractic & Spine Clinic",
        url: `${SITE_URL}/about`,
      },
      hasCredential: profile.credentials,
      knowsAbout: profile.focuses,
    },
    buildBreadcrumbSchema(breadcrumbItems, SITE_URL),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: profile.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

function DoctorProfilePageRoute() {
  const { slug = "" } = useParams({ from: "/doctors/$slug" });
  const resolved = resolveDoctor(slug);

  if (!resolved) {
    return <Navigate to="/team" replace />;
  }
  const { doctor, profile } = resolved;

  const breadcrumbItems = [{ label: "About", path: "/about" }, { label: doctor.name }];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 hero-pattern" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-10 pb-16 md:pb-24">
          <Breadcrumbs
            items={breadcrumbItems}
            className="mb-8 [&_a]:text-primary-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_ol]:text-primary-200/80 [&_svg]:text-primary-300/60"
          />
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="text-white">
              <span className="inline-block text-teal-300 font-semibold text-sm tracking-widest uppercase mb-4">
                {profile.role}
              </span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-4">
                {doctor.name}
              </h1>
              <p className="text-primary-100 text-lg leading-relaxed mb-6">{doctor.intro}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-primary-100/90 mb-8">
                <span className="inline-flex items-center gap-2">
                  <GraduationCap size={16} className="text-teal-300" />
                  {doctor.qualification}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Award size={16} className="text-teal-300" />
                  {doctor.experience}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-teal-300" />
                  South Bopal, Ahmedabad
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${PHONE}`} className="btn-white text-base px-6 py-3">
                  <Phone size={18} /> Book Appointment
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition-all"
                >
                  <CalendarCheck size={18} /> Contact Clinic
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-hero aspect-[4/5] max-h-[560px]">
                <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-6 bg-white rounded-2xl shadow-card-hover px-5 py-4">
                <div className="flex items-center gap-1.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="font-bold text-neutral-900">{doctor.rating} Patient Rating</div>
                <div className="text-neutral-500 text-xs">Verified Google reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI-optimized summary + quick outcomes strip */}
      <section className="py-8 bg-primary-50/60 border-y border-primary-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6 items-center">
          <p className="text-neutral-700 leading-relaxed md:col-span-2">{profile.seoDescription}</p>
          <div className="flex md:flex-col gap-4 md:gap-3 md:border-l md:border-primary-200 md:pl-6">
            <div>
              <div className="font-heading font-bold text-primary-700 text-xl">
                {doctor.rating}★
              </div>
              <div className="text-neutral-500 text-xs">Patient rating</div>
            </div>
            <div>
              <div className="font-heading font-bold text-primary-700 text-xl">
                {doctor.experience}
              </div>
              <div className="text-neutral-500 text-xs">Clinical experience</div>
            </div>
            <div>
              <div className="font-heading font-bold text-primary-700 text-xl">868+</div>
              <div className="text-neutral-500 text-xs">Clinic Google reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 md:py-20 section-glow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="section-tag">About {doctor.name.split(" ").slice(0, 2).join(" ")}</span>
          <h2 className="section-heading mb-6">A Trusted Name in Non-Surgical Spine Care</h2>
          <div className="space-y-4 text-neutral-600 leading-relaxed">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="py-16 md:py-20 section-wash">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-tag">Areas of Expertise</span>
            <h2 className="section-heading mb-4">
              What {doctor.name.split(" ")[0]} {doctor.name.split(" ")[1]} Treats
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {profile.focuses.map((f) => (
              <div key={f} className="card p-4 flex items-center gap-3">
                <CheckCircle2 size={18} className="text-primary-600 flex-shrink-0" />
                <span className="text-neutral-800 font-medium text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach + Credentials */}
      <section className="py-16 md:py-20 section-tint">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <h3 className="font-heading font-bold text-neutral-900 text-xl mb-4">
              Treatment Approach
            </h3>
            <p className="text-neutral-600 leading-relaxed">{profile.approach}</p>
          </div>
          <div className="card p-8">
            <h3 className="font-heading font-bold text-neutral-900 text-xl mb-4">Credentials</h3>
            <ul className="space-y-3">
              {profile.credentials.map((c) => (
                <li key={c} className="flex items-start gap-2 text-neutral-600">
                  <Award size={18} className="text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related internal links */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h3 className="font-heading font-bold text-neutral-900 text-xl mb-6 text-center">
            Continue Exploring
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link to="/about" className="card p-6 group">
              <h4 className="font-semibold text-neutral-900 mb-1 group-hover:text-primary-600">
                About the Clinic
              </h4>
              <p className="text-neutral-500 text-sm">Our story, philosophy and approach.</p>
            </Link>
            <Link to="/team" className="card p-6 group">
              <h4 className="font-semibold text-neutral-900 mb-1 group-hover:text-primary-600">
                Our Team
              </h4>
              <p className="text-neutral-500 text-sm">Meet the full clinical &amp; support team.</p>
            </Link>
            <Link to="/services" className="card p-6 group">
              <h4 className="font-semibold text-neutral-900 mb-1 group-hover:text-primary-600">
                Services
              </h4>
              <p className="text-neutral-500 text-sm">Explore chiropractic &amp; rehab services.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 section-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="section-tag">FAQs</span>
            <h2 className="section-heading">About {doctor.name}</h2>
          </div>
          <div className="space-y-4">
            {profile.faqs.map((f) => (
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
            Book Your Consultation Today
          </h2>
          <p className="text-primary-200 text-lg mb-8">
            Talk to {doctor.name} at Precision Chiropractic &amp; Spine Clinic — your first step to
            lasting, non-surgical pain relief is one call away.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="btn-white text-lg px-7 py-4 font-bold">
              <Phone size={20} /> Call Now — {PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-7 py-4 rounded-lg text-lg"
            >
              <ArrowRight size={20} /> Contact the Clinic
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/doctors/$slug")({
  head: ({ params }) => {
    const slug = params.slug;
    const resolved = resolveDoctor(slug);
    const title =
      resolved?.profile.seoTitle ??
      `Doctor Profile | ${slug.replace(/-/g, " ")} | Precision Chiropractic`;
    const description =
      resolved?.profile.seoDescription ??
      "Meet an experienced chiropractor, osteopath, or physiotherapist at Precision Chiropractic & Spine Clinic in Ahmedabad.";
    const canonical = `/doctors/${slug}`;
    const ogImage = resolved?.doctor.photo;

    return createSeoHead({
      title,
      description,
      canonical,
      ogType: "profile",
      ogImage: ogImage ?? SITE.logo,
      ogImageAlt: resolved ? `${resolved.doctor.name} — ${resolved.profile.role}` : undefined,
      jsonLd: resolved
        ? buildDoctorJsonLd(slug, resolved.doctor, resolved.profile)
        : {
            "@context": "https://schema.org",
            "@type": "Person",
            name: slug.replace(/-/g, " "),
            url: `${SITE_URL}/doctors/${slug}`,
          },
    });
  },
  component: DoctorProfilePageRoute,
});
