import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { SITE } from "../config/site";

const SITE_URL = SITE.url;

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const breadcrumbItems = [{ label: "Gallery" }];
const galleryJsonLd = buildBreadcrumbSchema(breadcrumbItems, SITE_URL);

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=800",
    full: "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Modern reception area",
    label: "Reception & Waiting Area",
    category: "Reception",
  },
  {
    src: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Clinic exterior and entrance",
    label: "Clinic Entrance",
    category: "Reception",
  },
  {
    src: "https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Treatment room",
    label: "Treatment Room",
    category: "Treatment Rooms",
  },
  {
    src: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Consultation room",
    label: "Consultation Room",
    category: "Treatment Rooms",
  },
  {
    src: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Rehabilitation equipment",
    label: "Rehab Equipment",
    category: "Equipment",
  },
  {
    src: "https://images.pexels.com/photos/7991157/pexels-photo-7991157.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/7991157/pexels-photo-7991157.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Exercise and recovery area",
    label: "Exercise & Recovery Area",
    category: "Equipment",
  },
  {
    src: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Chiropractor treating a patient",
    label: "Chiropractic Adjustment",
    category: "Patient Experience",
  },
  {
    src: "https://images.pexels.com/photos/5794033/pexels-photo-5794033.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/5794033/pexels-photo-5794033.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Spinal adjustment session",
    label: "Spinal Adjustment",
    category: "Patient Experience",
  },
  {
    src: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Doctor consultation with patient",
    label: "Doctor Consultation",
    category: "Team",
  },
];

const categories = [
  "All",
  "Reception",
  "Treatment Rooms",
  "Equipment",
  "Team",
  "Patient Experience",
];

function GalleryPageRoute() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  const close = () => setActiveIndex(null);
  const showPrev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const showNext = () => setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, filtered.length]);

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
              Our Facilities
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-white">
            Step Inside <span className="text-teal-300">Precision Chiropractic</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            A clean, modern, and welcoming clinic designed around your comfort and recovery.
          </p>
        </div>
      </section>

      {/* Filterable grid */}
      <section className="py-16 md:py-24 section-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  filter === cat
                    ? "bg-primary-600 text-white"
                    : "bg-white text-neutral-600 border border-neutral-200 hover:border-primary-300 hover:text-primary-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(({ src, alt, label, category }, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveIndex(i)}
                className="relative rounded-2xl overflow-hidden group text-left cursor-zoom-in aspect-[4/3] shadow-card hover:shadow-card-hover transition-shadow"
              >
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="trust-badge mb-2 bg-white/15 text-white border-white/20 backdrop-blur-sm">
                    {category}
                  </span>
                  <div className="text-white font-semibold text-sm mt-2">{label}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-neutral-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={filtered[activeIndex].label}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-2 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-2xl overflow-hidden shadow-hero">
              <img
                src={filtered[activeIndex].full}
                alt={filtered[activeIndex].alt}
                className="w-full max-h-[80vh] object-contain bg-neutral-900"
              />
            </div>
            <p className="text-center text-white/80 text-sm font-medium mt-4">
              {filtered[activeIndex].label} · {activeIndex + 1} / {filtered.length}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-2 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/gallery")({
  head: () =>
    createSeoHead({
      title: "Clinic Gallery | Precision Chiropractic & Spine Clinic",
      description:
        "Take a look inside Precision Chiropractic & Spine Clinic — our reception, treatment rooms, rehabilitation equipment, and expert team in South Bopal, Ahmedabad.",
      canonical: "/gallery",
      keywords: "chiropractic clinic photos, Precision Chiropractic Ahmedabad gallery",
      jsonLd: galleryJsonLd,
    }),
  component: GalleryPageRoute,
});
