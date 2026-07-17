import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "What is chiropractic care and is it safe?",
    a: "Chiropractic care is a regulated healthcare profession focused on diagnosing and treating disorders of the musculoskeletal system, particularly the spine. It is safe, non-invasive, and drug-free. Our practitioners are fully certified and follow evidence-based protocols to ensure your safety at every step.",
  },
  {
    q: "How many sessions will I need?",
    a: "The number of sessions depends on your specific condition, its severity, and how your body responds to treatment. Some patients experience significant relief after just 3–5 sessions, while chronic conditions may require ongoing care. We provide a clear treatment plan after your initial assessment so you know exactly what to expect.",
  },
  {
    q: "Will chiropractic treatment be painful?",
    a: "Many patients find chiropractic adjustments comfortable and even relieving, though this can vary by individual. Some experience mild soreness in the treated area for 24–48 hours after their first few sessions — similar to how muscles can feel after a workout. If soreness persists or concerns you, let your practitioner know.",
  },
  {
    q: "Do I need a referral from my doctor to visit?",
    a: "No referral is required. You can call us directly to schedule a consultation. However, if you have been referred by your physician or have existing medical reports, please bring them to your first appointment as they help us provide better care.",
  },
  {
    q: "Can chiropractic care help with disc problems (HIVD/Slip Disc)?",
    a: "Yes. Chiropractic care is one of the most effective non-surgical options for managing herniated or bulging discs. We use specific gentle techniques combined with therapeutic exercises to decompress the disc and relieve nerve pressure without surgery.",
  },
  {
    q: "What should I expect during my first visit?",
    a: "Your first visit typically lasts 45–60 minutes. It includes a detailed health history review, physical and postural assessment, and — if needed — imaging referral. You'll leave with our assessment of your diagnosis and a proposed treatment plan, which we'll walk you through clearly.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 section-tint">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="section-tag">FAQ</span>
          <h2 className="section-heading mb-4">Frequently Asked Questions</h2>
          <p className="section-subheading">
            Quick answers to the most common questions from our patients.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-start gap-4 px-6 py-5 text-left"
              >
                <span className="flex-1 font-heading font-semibold text-neutral-900 text-base leading-snug">
                  {q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-primary-500 flex-shrink-0 mt-0.5 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5 text-neutral-600 text-sm leading-relaxed border-t border-neutral-100 pt-4">
                  {a}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed text-center mt-8">
          Individual results vary. Treatment duration and outcomes depend on the patient&apos;s
          condition, diagnosis, and response to care.
        </p>

        <div className="text-center mt-10">
          <Link to="/patient-resources/faq" className="btn-outline">
            View All FAQs
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
