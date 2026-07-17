import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import TreatmentSections from "@/components/services/TreatmentSections";
import { getCoreService } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

const service = getCoreService("manual-therapy")!;

export const Route = createFileRoute("/services/manual-therapy")({
  head: () =>
    createSeoHead({
      title: service.seoTitle,
      description: service.seoDescription,
      canonical: `/services/${service.slug}`,
      ogType: "article",
      keywords: "manual therapy Ahmedabad, myofascial release, dry needling, cupping therapy",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: service.title,
        url: `${SITE.url}/services/${service.slug}`,
      },
    }),
  component: () => (
    <ServiceDetailLayout
      service={service}
      categoriesSlot={
        <TreatmentSections
          parentSlug="manual-therapy"
          variant="bento"
          sectionTag="Our Manual Therapy Techniques"
          heading="Hands-on techniques, organized by focus"
          subheading="Explore the full range of manual therapy techniques we offer, grouped by clinical approach."
          groups={[
            {
              title: "Soft Tissue Therapy",
              emoji: "💆",
              tag: "Soft Tissue",
              description:
                "Targeted release techniques for muscle, fascia, and neural tissue restrictions.",
              initial: ["Myofascial Release", "Adhesion Release Method", "Neural Tissue Release"],
            },
            {
              title: "Instrument-Assisted Therapy",
              emoji: "🛠️",
              tag: "Instrument-Assisted",
              description:
                "Specialized tool-based techniques to treat soft-tissue restrictions and scar tissue.",
              initial: ["IASTM"],
            },
            {
              title: "Dry Needling & Cupping",
              emoji: "🩹",
              tag: "Needling & Cupping",
              description:
                "Trigger-point and decompression therapies to relieve deep muscular tension.",
              initial: ["Dry Needling", "Cupping"],
            },
            {
              title: "Osteopathic Therapy",
              emoji: "🦴",
              tag: "Osteopathy",
              description:
                "Whole-body osteopathic techniques addressing cranial, visceral, and muscular systems.",
              initial: ["Cranial Osteopathy", "Visceral Osteopathy"],
              extra: ["Osteopathic Muscle Release"],
            },
            {
              title: "Mobility Therapy",
              emoji: "🤸",
              tag: "Mobility",
              description:
                "Restoring joint range of motion, tissue extensibility, and lymphatic flow.",
              initial: ["Stretching", "Mobilization", "Lymphatic Drainage"],
            },
          ]}
        />
      }
    />
  ),
});
