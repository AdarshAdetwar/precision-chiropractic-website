import { Star, ShieldCheck, Award, BadgeCheck, Users } from "lucide-react";

const trustMarks = [
  { icon: ShieldCheck, label: "NABH Accredited Standards" },
  { icon: Award, label: "Excellence in Spine Care Award, 2023" },
  { icon: BadgeCheck, label: "Member, Indian Chiropractic Association" },
  { icon: Users, label: "5,000+ Patients Treated" },
];

export default function Testimonials() {
  return (
    <section className="section-wash py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag">Patient Stories</span>
          <h2 className="section-heading mb-4">What Patients Say</h2>
          <p className="section-subheading">
            Real recoveries from real patients — this is the trust we've built across Ahmedabad
            since 2014.
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-6">
          <div className="testimonial-card text-center">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-neutral-600 leading-relaxed">
              Google Reviews will be displayed here once authentic reviews are available.
            </p>
          </div>
        </div>

        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-2 text-primary-600 font-semibold text-sm">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            Google Reviews coming soon
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-primary-100/60 flex flex-wrap justify-center gap-3">
          {trustMarks.map(({ icon: Icon, label }) => (
            <span key={label} className="trust-badge">
              <Icon size={14} className="text-primary-600" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
