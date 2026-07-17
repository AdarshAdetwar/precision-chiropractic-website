import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Clock, Star, Users } from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { doctors } from "../components/home/Doctors";
import { SITE } from "../config/site";

const SITE_URL = SITE.url;

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const breadcrumbItems = [{ label: "Our Doctors" }];
const doctorsJsonLd = buildBreadcrumbSchema(breadcrumbItems, SITE_URL);

function DoctorsPageRoute() {
  return (
    <>
      {/* Hero */}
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
              Our Specialists
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-white">
            Meet Our <span className="text-teal-300">Doctors</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Qualified, compassionate specialists dedicated to your recovery and long-term wellbeing.
          </p>
        </div>
      </section>

      {/* Doctor cards */}
      <section className="py-20 md:py-28 section-tint">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/10 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                  <div className="absolute inset-x-0 bottom-0 p-6 transition-opacity duration-300 group-hover:opacity-0">
                    <span className="inline-block bg-teal-400/20 text-teal-200 text-xs font-bold tracking-wide uppercase px-3 py-1 rounded-full mb-2 backdrop-blur-sm">
                      {specialty}
                    </span>
                    <h3 className="font-heading font-bold text-white text-xl">{name}</h3>
                  </div>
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

          <div className="text-center mt-12">
            <Link to="/team" className="btn-outline">
              <Users size={18} />
              Meet the Full Support Team
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/doctors/")({
  head: () =>
    createSeoHead({
      title: "Our Doctors | Precision Chiropractic & Spine Clinic",
      description:
        "Meet the qualified chiropractors, osteopath, and physiotherapist behind Precision Chiropractic & Spine Clinic in South Bopal, Ahmedabad.",
      canonical: "/doctors",
      keywords:
        "chiropractor Ahmedabad, physiotherapist South Bopal, Precision Chiropractic doctors",
      jsonLd: doctorsJsonLd,
    }),
  component: DoctorsPageRoute,
});
