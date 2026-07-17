import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Serving Ahmedabad since 2014",
  "Modern chiropractic & physiotherapy equipment",
  "Dedicated team of certified specialists",
  "Tailored treatment plans for every patient",
];

export default function About() {
  return (
    <section className="py-20 md:py-28 section-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-3xl overflow-hidden aspect-[16/9]">
                <img
                  loading="lazy"
                  src="https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Precision Chiropractic Clinic"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  loading="lazy"
                  src="https://images.pexels.com/photos/3759079/pexels-photo-3759079.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Clinic treatment room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  loading="lazy"
                  src="https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Doctor consultation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 lg:-bottom-6 lg:left-auto lg:translate-x-0 lg:-right-6 bg-primary-600 text-white rounded-2xl px-6 py-4 text-center shadow-hero">
              <div className="font-bold text-3xl font-heading">10+</div>
              <div className="text-primary-200 text-sm font-medium">Years of Excellence</div>
            </div>
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <span className="section-tag">About Us</span>
            <h2 className="section-heading mb-5">
              Ahmedabad's Most Trusted
              <br />
              <span className="text-primary-600">Chiropractic Clinic</span>
            </h2>
            <p className="section-subheading mb-6">
              Precision Chiropractic & Spine Clinic was founded with a single mission: to deliver
              the highest quality chiropractic and spine care in a compassionate, evidence-based
              environment. Located in South Bopal, Ahmedabad, we have helped thousands of patients
              reclaim their mobility and quality of life — without surgery or dependency on
              painkillers.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-8">
              Led by Dr. Utkarsh V. Aknurwar, our clinic combines advanced diagnostic technology
              with hands-on chiropractic expertise. We take time to understand the root cause of
              your pain, not just the symptoms.
            </p>
            <ul className="space-y-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-teal-500 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary">
              Learn More About Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
