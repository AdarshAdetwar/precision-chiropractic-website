import {
  Phone,
  ClipboardCheck,
  FileText,
  Shirt,
  Clock3,
  CreditCard,
  MessageCircleQuestion,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { SITE, CONTACT } from "../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const SITE_URL = SITE.url;

const steps = [
  {
    icon: FileText,
    title: "Bring Your Medical History",
    description:
      "Any prior X-rays, MRI scans, prescriptions, or doctor referral letters help us build an accurate picture of your condition from day one.",
  },
  {
    icon: Shirt,
    title: "Wear Comfortable Clothing",
    description:
      "Loose, stretchable clothing makes it easier for us to assess your posture and movement, and lets you move freely during any hands-on evaluation.",
  },
  {
    icon: Clock3,
    title: "Arrive 10–15 Minutes Early",
    description:
      "This gives you time to complete a short intake form covering your symptoms, medical history, and lifestyle before your consultation begins.",
  },
  {
    icon: ClipboardCheck,
    title: "Expect a Thorough Assessment",
    description:
      "Your first visit (45–60 minutes) includes a detailed history review plus a physical and postural assessment — not just a quick look at where it hurts.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Ask Questions, Anytime",
    description:
      "We'll walk you through what we find and why, in plain language. You'll leave with a clear diagnosis and a proposed treatment plan — never guesswork.",
  },
  {
    icon: CreditCard,
    title: "Payment & Packages",
    description:
      "We accept cash, cards, and UPI. If ongoing care is recommended, our front desk will explain multi-session package options with no pressure to commit upfront.",
  },
];

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const breadcrumbItems = [
  { label: "Patient Resources", path: "/patient-resources/faq" },
  { label: "First Visit Guide" },
];
const firstVisitJsonLd = buildBreadcrumbSchema(breadcrumbItems, SITE_URL);

function FirstVisitPageRoute() {
  return (
    <>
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
              Patient Resources
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-white">
            Preparing for Your <span className="text-teal-300">First Visit</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            A little preparation helps us make the most of your first consultation. Here's exactly
            what to expect.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 section-tint">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="relative">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-primary-200" />
            <div className="space-y-10">
              {steps.map(({ icon: Icon, title, description }, i) => (
                <div key={title} className="relative pl-16">
                  <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-card ring-4 ring-white">
                    <Icon size={20} />
                  </div>
                  <span className="text-xs font-bold text-primary-600 tracking-widest uppercase">
                    Step {i + 1}
                  </span>
                  <h3 className="font-heading font-bold text-neutral-900 text-lg mt-1 mb-2">
                    {title}
                  </h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 section-glow">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="section-heading mb-4">Ready to Book Your First Visit?</h2>
          <p className="section-subheading mb-8">
            Call or WhatsApp us to find a time that works for you — most patients are seen within 48
            hours.
          </p>
          <a href={`tel:${PHONE}`} className="btn-primary">
            <Phone size={18} />
            Call Us — {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/patient-resources/first-visit")({
  head: () =>
    createSeoHead({
      title: "First Visit Guide | Precision Chiropractic & Spine Clinic",
      description:
        "Everything you need to know before your first chiropractic appointment at Precision Chiropractic & Spine Clinic — what to bring, what to wear, and what to expect.",
      canonical: "/patient-resources/first-visit",
      keywords:
        "first chiropractic visit, what to expect chiropractor, chiropractic consultation Ahmedabad",
      jsonLd: firstVisitJsonLd,
    }),
  component: FirstVisitPageRoute,
});
