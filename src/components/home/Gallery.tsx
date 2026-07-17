import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Images, X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=800",
    full: "https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Modern reception area",
    label: "Reception",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Treatment room",
    label: "Treatment Room",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Consultation room",
    label: "Consultation Room",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Rehabilitation equipment",
    label: "Equipment",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/7991157/pexels-photo-7991157.jpeg?auto=compress&cs=tinysrgb&w=600",
    full: "https://images.pexels.com/photos/7991157/pexels-photo-7991157.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Exercise and recovery area",
    label: "Exercise Area",
    span: "",
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showPrev = () =>
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length,
    );
  const showNext = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));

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
  }, [activeIndex]);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag">Our Facilities</span>
          <h2 className="section-heading mb-4">Our Clinic & Facilities</h2>
          <p className="section-subheading">
            Step inside Precision Chiropractic — a clean, modern, and welcoming environment designed
            for your comfort and recovery.
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-4 h-[480px]">
          {galleryImages.map(({ src, alt, label, span }, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`relative rounded-2xl overflow-hidden group text-left cursor-zoom-in ${span}`}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-semibold text-sm">{label}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {galleryImages.slice(0, 4).map(({ src, alt, label }, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className="relative rounded-xl overflow-hidden aspect-square text-left"
            >
              <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                <span className="text-white text-xs font-medium">{label}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/gallery" className="btn-outline gap-2">
            <Images size={18} />
            View Full Gallery
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Lightbox modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-neutral-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={galleryImages[activeIndex].label}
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
                src={galleryImages[activeIndex].full}
                alt={galleryImages[activeIndex].alt}
                className="w-full max-h-[80vh] object-contain bg-neutral-900"
              />
            </div>
            <p className="text-center text-white/80 text-sm font-medium mt-4">
              {galleryImages[activeIndex].label} · {activeIndex + 1} / {galleryImages.length}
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
    </section>
  );
}
