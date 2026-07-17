import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bone,
  Move,
  Zap,
  Brain,
  PersonStanding,
  Dumbbell,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface Pathway {
  id: string;
  label: string;
  icon: typeof Bone;
  likely: string[];
  treatment: string;
  treatmentDescription: string;
  treatmentPath: string;
  conditionsPath: string;
  outlook: string;
}

const pathways: Pathway[] = [
  {
    id: "back",
    label: "My back hurts",
    icon: Bone,
    likely: ["Low back pain", "Slip disc (L4-L5 / L5-S1)", "Lumbar stenosis"],
    treatment: "Chiropractic Adjustment",
    treatmentDescription:
      "Precise spinal adjustments to restore alignment and take pressure off irritated nerves and discs.",
    treatmentPath: "/services/chiropractic-care",
    conditionsPath: "/conditions/chiropractic",
    outlook: "Some patients notice relief within 3–6 sessions; timelines vary by case.",
  },
  {
    id: "neck",
    label: "My neck hurts",
    icon: Move,
    likely: ["Neck pain", "Cervical spondylitis", "Tech-neck & posture strain"],
    treatment: "Manual Therapy",
    treatmentDescription:
      "Hands-on mobilization and soft-tissue work to release cervical tension and restore range of motion.",
    treatmentPath: "/services/manual-therapy",
    conditionsPath: "/conditions/chiropractic",
    outlook: "Stiffness and tension may ease within 2–4 weeks of care, depending on severity.",
  },
  {
    id: "leg",
    label: "Pain shoots down my leg",
    icon: Zap,
    likely: ["Sciatica", "Lumbar disc herniation", "Nerve compression"],
    treatment: "Pain Management",
    treatmentDescription:
      "Targeted decompression and nerve-focused therapy to calm sciatic pain at its source.",
    treatmentPath: "/services/pain-management",
    conditionsPath: "/conditions/chiropractic",
    outlook: "Nerve-related symptoms may ease gradually over 4–8 sessions; response varies.",
  },
  {
    id: "headache",
    label: "I get frequent headaches",
    icon: Brain,
    likely: ["Cervicogenic headache", "Migraine", "Tension headache"],
    treatment: "Manual Therapy",
    treatmentDescription:
      "Correcting upper-cervical alignment and easing muscular tension that refers pain to the head.",
    treatmentPath: "/services/manual-therapy",
    conditionsPath: "/conditions/chiropractic",
    outlook: "Some patients notice fewer, milder episodes within a month.",
  },
  {
    id: "shoulder",
    label: "My shoulder won't move freely",
    icon: PersonStanding,
    likely: ["Frozen shoulder", "Rotator cuff strain", "Postural imbalance"],
    treatment: "Rehabilitation",
    treatmentDescription:
      "Guided mobility work and corrective exercise to rebuild strength and restore full range of motion.",
    treatmentPath: "/services/rehabilitation",
    conditionsPath: "/conditions/chiropractic",
    outlook: "Mobility gains may become noticeable within 4–6 weeks, depending on severity.",
  },
  {
    id: "sports",
    label: "I'm recovering from a sports injury",
    icon: Dumbbell,
    likely: ["Ligament sprain", "Muscle strain", "Post-injury stiffness"],
    treatment: "Rehabilitation",
    treatmentDescription:
      "A structured recovery program to rebuild strength safely and help prevent the injury from recurring.",
    treatmentPath: "/services/rehabilitation",
    conditionsPath: "/conditions/chiropractic",
    outlook:
      "Some athletes return to full activity within 6–8 weeks; recovery time depends on the injury.",
  },
];

export default function SymptomPathway() {
  const [activeId, setActiveId] = useState(pathways[0].id);
  const active = pathways.find((p) => p.id === activeId) ?? pathways[0];

  return (
    <section className="py-20 md:py-28 section-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag">Start Here</span>
          <h2 className="section-heading mb-4">What Brings You In Today?</h2>
          <p className="section-subheading">
            Tell us what you're feeling, and we'll show you how we approach it — from likely cause,
            to treatment, to what recovery tends to look like.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 items-start">
          {/* Symptom picker */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 lg:col-span-2"
            role="tablist"
            aria-label="Choose a symptom"
          >
            {pathways.map(({ id, label, icon: Icon }) => {
              const isActive = id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(id)}
                  className={`flex items-center gap-3 text-left rounded-2xl border px-4 py-4 transition-all duration-200 ${
                    isActive
                      ? "bg-primary-600 border-primary-600 shadow-card-hover"
                      : "bg-white border-neutral-100 shadow-card hover:border-primary-200"
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isActive ? "bg-white/15 text-white" : "bg-primary-50 text-primary-600"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span
                    className={`font-heading font-semibold text-sm leading-snug ${
                      isActive ? "text-white" : "text-neutral-800"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Result panel */}
          <div className="lg:col-span-3">
            <div className="card p-7 md:p-9 h-full" role="tabpanel">
              <span className="inline-flex items-center gap-1.5 text-teal-600 font-semibold text-xs tracking-widest uppercase mb-4">
                <Sparkles size={14} />
                Your likely pathway
              </span>

              <h3 className="font-heading font-bold text-neutral-900 text-xl md:text-2xl mb-5">
                {active.label}
              </h3>

              <div className="mb-6">
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2.5">
                  This is often caused by
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.likely.map((item) => (
                    <span
                      key={item}
                      className="text-sm font-medium text-primary-700 bg-primary-50 border border-primary-100 rounded-full px-3.5 py-1.5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6 pt-6 border-t border-neutral-100">
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">
                  How we treat it
                </div>
                <div className="font-heading font-bold text-neutral-900 mb-1.5">
                  {active.treatment}
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {active.treatmentDescription}
                </p>
              </div>

              <div className="mb-7 pt-6 border-t border-neutral-100">
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">
                  What to expect
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed">{active.outlook}</p>
                <p className="text-neutral-500 text-xs leading-relaxed mt-2">
                  Individual results vary. Treatment duration and outcomes depend on your condition,
                  diagnosis, and response to care.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to={active.treatmentPath} className="btn-primary flex-1 sm:flex-none">
                  See {active.treatment}
                  <ArrowRight size={18} />
                </Link>
                <Link to={active.conditionsPath} className="btn-outline flex-1 sm:flex-none">
                  Explore All Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
