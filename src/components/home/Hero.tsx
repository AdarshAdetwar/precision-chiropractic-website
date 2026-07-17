import { Phone, Star, CheckCircle2, Users, Award, Stethoscope } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { CONTACT } from "../../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;

const stats = [
  { icon: Award, value: "10+", label: "Years of Experience" },
  { icon: Users, value: "5000+", label: "Happy Patients" },
  { icon: Stethoscope, value: "2", label: "Expert Doctors" },
  { icon: CheckCircle2, value: "100%", label: "Evidence-Based Care" },
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 overflow-hidden pt-16 md:pt-20">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-800/20 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-white">
            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-white font-semibold text-sm">5.0</span>
              <span className="text-white/70 text-sm">· 868 Google Reviews</span>
            </div>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
              Expert Spine &<br />
              <span className="text-teal-300">Chiropractic Care</span>
              <br />
              in Ahmedabad
            </h1>

            <p className="text-primary-100 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Evidence-based chiropractic and non-surgical spine care, delivered with precision by
              Ahmedabad's trusted specialist team.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href={`tel:${PHONE}`}
                className="btn-white text-lg px-7 py-4 font-bold shadow-hero"
              >
                <Phone size={20} />
                Call Now — {PHONE_DISPLAY}
              </a>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-7 py-4 rounded-lg transition-all duration-200 text-lg"
              >
                Learn More
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4">
              {["NABH Accredited Standards", "Certified Chiropractors", "No-Surgery Approach"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-1.5 text-primary-200 text-sm">
                    <CheckCircle2 size={15} className="text-teal-400 flex-shrink-0" />
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Right — doctor image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-hero aspect-[4/5] max-h-[580px]">
              <img
                src="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Chiropractor with patient"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
            </div>
            {/* Floating card — location */}
            <div className="absolute -bottom-5 -left-6 bg-white rounded-2xl shadow-card-hover px-5 py-4 flex items-center gap-3">
              <div className="w-11 h-11 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1a75e8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-neutral-900 text-sm">South Bopal, Ahmedabad</div>
                <div className="text-neutral-500 text-xs">Gujarat 380057</div>
              </div>
            </div>
            {/* Floating card — rating */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card-hover px-5 py-4">
              <div className="flex items-center gap-1.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="font-bold text-neutral-900 text-lg">5.0 / 5.0</div>
              <div className="text-neutral-500 text-xs">Based on 868 reviews</div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 text-center hover:bg-white/15 transition-colors"
            >
              <div className="w-10 h-10 bg-teal-400/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon size={20} className="text-teal-300" />
              </div>
              <div className="text-white font-bold text-2xl md:text-3xl font-heading">{value}</div>
              <div className="text-primary-200 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
