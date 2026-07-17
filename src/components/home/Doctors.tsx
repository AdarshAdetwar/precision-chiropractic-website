import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Clock, Star } from "lucide-react";

export const doctors = [
  {
    slug: "dr-utkarsh-aknurwar",
    name: "Dr. Utkarsh V. Aknurwar",
    qualification: "M.Ost, PGDO (Canada), BPT — Chiropractor, Osteopath & Spine Rehab Specialist",
    experience: "10+ Years",
    rating: "5.0",
    intro:
      "Founder of Precision Chiropractic & Spine Clinic and developer of the Advanced Non-Surgical Osteopractic Approach. A trusted chiropractor, osteopath and spine rehabilitation specialist in Ahmedabad, currently pursuing a PhD in spine research.",
    photo:
      "https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=500",
    path: "/doctors/dr-utkarsh-aknurwar",
    specialty: "Chiropractic, Osteopathy & Spine Rehab",
  },
  {
    slug: "dr-dharmanshi-soni",
    name: "Dr. Dharmanshi R. Soni",
    qualification: "Physiotherapist & Wellness Coach",
    experience: "7+ Years",
    rating: "5.0",
    intro:
      "Physiotherapist and wellness coach focused on evidence-based rehabilitation, movement, and general lifestyle and nutrition guidance to support patients' overall wellbeing alongside their medical care.",
    photo:
      "https://images.pexels.com/photos/5214949/pexels-photo-5214949.jpeg?auto=compress&cs=tinysrgb&w=500",
    path: "/doctors/dr-dharmanshi-soni",
    specialty: "Physiotherapy & Wellness Coaching",
  },
];

export default function Doctors() {
  return (
    <section className="py-20 md:py-28 section-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag">Our Specialists</span>
          <h2 className="section-heading mb-4">Meet Our Doctors</h2>
          <p className="section-subheading">
            Our team of qualified and compassionate specialists is dedicated to your recovery and
            long-term wellbeing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {doctors.map(
            ({ name, qualification, experience, rating, intro, photo, path, specialty }) => (
              <Link
                key={name}
                to={path}
                className="group relative block aspect-[4/5] min-h-[520px] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300"
              >
                <img
                  loading="lazy"
                  src={photo}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Default state: name + specialty over a soft gradient, fades out on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/10 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                <div className="absolute inset-x-0 bottom-0 p-6 transition-opacity duration-300 group-hover:opacity-0">
                  <span className="inline-block bg-teal-400/20 text-teal-200 text-xs font-bold tracking-wide uppercase px-3 py-1 rounded-full mb-2 backdrop-blur-sm">
                    {specialty}
                  </span>
                  <h3 className="font-heading font-bold text-white text-xl">{name}</h3>
                </div>

                {/* Hover state: full detail panel */}
                <div className="absolute inset-0 bg-neutral-950/95 p-5 sm:p-6 md:p-7 flex flex-col justify-center overflow-y-auto opacity-100 translate-y-0 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
                  <span className="inline-block w-fit bg-teal-400/15 text-teal-300 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
                    {specialty}
                  </span>
                  <h3 className="font-heading font-bold text-white text-xl mb-2">{name}</h3>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-amber-300 text-sm font-semibold ml-1">{rating}</span>
                  </div>
                  <p className="text-neutral-300 text-sm leading-relaxed mb-4">{intro}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5">
                    <div className="flex items-center gap-1.5 text-neutral-400 text-xs">
                      <GraduationCap size={14} className="text-teal-400" />
                      {qualification}
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-400 text-xs">
                      <Clock size={14} className="text-teal-400" />
                      {experience} Experience
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold text-sm px-5 py-2.5 rounded-lg w-fit group-hover:gap-3 transition-all">
                    View Full Profile <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ),
          )}
        </div>

        <div className="text-center mt-10">
          <Link to="/team" className="btn-outline">
            Meet the Full Team
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
