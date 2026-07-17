import {
  UserCheck,
  FlaskConical,
  Monitor,
  HeartHandshake,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Personalized Care",
    description:
      "Every treatment plan is custom-designed after a thorough assessment of your unique condition, lifestyle, and recovery goals.",
    color: "bg-primary-100 text-primary-600",
  },
  {
    icon: FlaskConical,
    title: "Evidence-Based Treatment",
    description:
      "Our techniques are grounded in the latest clinical research, ensuring you receive care that is both safe and effective.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: Monitor,
    title: "Modern Equipment",
    description:
      "From digital X-ray analysis to therapeutic modalities, we use state-of-the-art equipment for accurate diagnosis and treatment.",
    color: "bg-primary-100 text-primary-700",
  },
  {
    icon: HeartHandshake,
    title: "Patient-Centered Approach",
    description:
      "We listen before we treat. Your comfort, questions, and concerns are our priority throughout every visit.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Recovery Focus",
    description:
      "We address root causes, not just symptoms. Our goal is to get you pain-free and keep you that way for life.",
    color: "bg-primary-100 text-primary-600",
  },
  {
    icon: ShieldCheck,
    title: "Experienced Specialists",
    description:
      "Led by Dr. Utkarsh V. Aknurwar with over a decade of chiropractic expertise and hundreds of successful recoveries.",
    color: "bg-teal-100 text-teal-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-primary-950 to-primary-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-teal-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight mb-4">
            The Precision Difference
          </h2>
          <p className="text-primary-200 text-lg leading-relaxed">
            We are not just a clinic — we are partners in your health journey. Here's what sets us
            apart.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 group"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${color}`}
              >
                <Icon size={22} />
              </div>
              <h3 className="font-heading font-bold text-white text-lg mb-2">{title}</h3>
              <p className="text-primary-200 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
