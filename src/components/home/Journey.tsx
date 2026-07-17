import {
  Phone,
  MessageSquare,
  CalendarCheck,
  ClipboardList,
  Stethoscope,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Call the Clinic",
    description:
      "Reach out to us by phone or WhatsApp to schedule your initial consultation at a time that suits you.",
    color: "bg-primary-900",
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    description:
      "Meet with our specialist to discuss your symptoms, medical history, and lifestyle in detail.",
    color: "bg-primary-800",
  },
  {
    icon: ClipboardList,
    title: "Assessment",
    description:
      "Undergo a thorough physical and postural assessment to understand your musculoskeletal condition.",
    color: "bg-primary-700",
  },
  {
    icon: CalendarCheck,
    title: "Diagnosis",
    description:
      "Receive a clear, evidence-based diagnosis that explains the root cause of your pain or discomfort.",
    color: "bg-primary-600",
  },
  {
    icon: Stethoscope,
    title: "Treatment",
    description:
      "Begin your personalized treatment plan — chiropractic adjustments, therapy, and rehabilitation.",
    color: "bg-teal-600",
  },
  {
    icon: TrendingUp,
    title: "Recovery & Follow-up",
    description:
      "Track your progress with scheduled follow-ups and receive guidance to prevent future recurrence.",
    color: "bg-teal-500",
  },
];

export default function Journey() {
  return (
    <section className="py-20 md:py-28 section-wash">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Your Path to Relief</span>
          <h2 className="section-heading mb-4">How Your Treatment Journey Works</h2>
          <p className="section-subheading">
            From your first call to a full recovery — here's what to expect when you choose
            Precision Chiropractic.
          </p>
        </div>

        {/* Desktop: horizontal steps */}
        <div className="hidden md:grid md:grid-cols-6 gap-4 relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-[8.5%] right-[8.5%] h-0.5 bg-gradient-to-r from-primary-900 via-primary-500 to-teal-400 z-0" />
          {steps.map(({ icon: Icon, title, description, color }, index) => (
            <div key={title} className="relative z-10 flex flex-col items-center text-center">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color} shadow-md mb-4`}
              >
                <Icon size={26} className="text-white" />
              </div>
              <div className="bg-white border border-neutral-100 rounded-xl px-3 py-1 mb-3">
                <span className="text-xs font-bold text-neutral-500 tracking-wide">
                  STEP {index + 1}
                </span>
              </div>
              <h3 className="font-heading font-bold text-neutral-900 text-sm mb-2">{title}</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical steps */}
        <div className="md:hidden space-y-4">
          {steps.map(({ icon: Icon, title, description, color }, index) => (
            <div key={title} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} shadow-md flex-shrink-0`}
                >
                  <Icon size={22} className="text-white" />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-neutral-300 to-neutral-100 mt-2" />
                )}
              </div>
              <div className="pb-6">
                <div className="text-xs font-bold text-neutral-500 tracking-wide mb-1">
                  STEP {index + 1}
                </div>
                <h3 className="font-heading font-bold text-neutral-900 text-base mb-1.5">
                  {title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
