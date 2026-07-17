import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const services = [
  {
    name: "Spinal Adjustment",
    description:
      "Precise manual manipulation to restore spinal alignment and relieve nerve pressure.",
    path: "/services/chiropractic-care",
    image:
      "https://images.pexels.com/photos/5794033/pexels-photo-5794033.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: "Most Popular",
  },
  {
    name: "Physiotherapy",
    description:
      "Structured rehabilitation programs to restore strength, flexibility, and function.",
    path: "/services/rehabilitation",
    image:
      "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: null,
  },
  {
    name: "Dry Needling",
    description: "Targeted trigger-point therapy to release chronic muscle tension and pain knots.",
    path: "/services/manual-therapy",
    image:
      "https://images.pexels.com/photos/8312859/pexels-photo-8312859.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: null,
  },
  {
    name: "Posture Correction",
    description: "Comprehensive postural assessment and customized correction programs.",
    path: "/services/rehabilitation",
    image:
      "https://images.pexels.com/photos/5793950/pexels-photo-5793950.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: null,
  },
  {
    name: "Sports Rehabilitation",
    description: "Injury recovery and performance optimization for athletes of all levels.",
    path: "/services/rehabilitation",
    image:
      "https://images.pexels.com/photos/20860588/pexels-photo-20860588.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: null,
  },
  {
    name: "Therapeutic Exercise",
    description: "Guided corrective exercise plans designed to support long-term spinal health.",
    path: "/services/rehabilitation",
    image:
      "https://images.pexels.com/photos/4506073/pexels-photo-4506073.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: null,
  },
];

export default function Services() {
  return (
    <section className="py-20 md:py-28 section-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag">Our Treatments</span>
          <h2 className="section-heading mb-4">Treatments We Offer</h2>
          <p className="section-subheading">
            We offer a comprehensive range of chiropractic and rehabilitative services, each
            tailored to address the root cause of your condition.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ name, description, path, image, tag }) => (
            <Link
              key={name}
              to={path}
              className="card overflow-hidden group flex flex-col hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  loading="lazy"
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/30 via-transparent to-transparent" />
                {tag && (
                  <span className="absolute top-4 left-4 text-xs font-semibold bg-white text-primary-700 px-3 py-1 rounded-full shadow-sm">
                    {tag}
                  </span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-neutral-900 text-lg mb-2 group-hover:text-primary-600 transition-colors">
                  {name}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed flex-1">{description}</p>
                <div className="flex items-center gap-1 text-primary-600 text-sm font-semibold mt-4">
                  Learn More{" "}
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services" className="btn-outline">
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
