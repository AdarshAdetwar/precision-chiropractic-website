import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import TreatmentSections from "@/components/services/TreatmentSections";
import { getCoreService } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

const service = getCoreService("assessment")!;

export const Route = createFileRoute("/services/assessment")({
  head: () =>
    createSeoHead({
      title: service.seoTitle,
      description: service.seoDescription,
      canonical: `/services/${service.slug}`,
      ogType: "article",
      keywords: "assessment chiropractic Ahmedabad, spinal assessment, clinical examination",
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
          parentSlug="assessment"
          variant="accordion"
          sectionTag="Our Assessments"
          heading="Detailed examinations that guide your treatment plan"
          subheading="Every treatment plan starts with a thorough assessment. Explore the examinations we offer, organized by focus area."
          slugOverrides={{
            "Osteopathic Examination for Spine, Muscle & Visceral Tissue":
              "osteopathic-spine-muscle-visceral-examination",
            "Posture & Muscle Examination": "posture-muscle-examination",
          }}
          groups={[
            {
              title: "Spinal Assessment",
              emoji: "🦴",
              tag: "Spine",
              description: "In-depth chiropractic evaluation of spinal structure and function.",
              initial: ["Physical Chiropractic Spinal Examination"],
            },
            {
              title: "Postural Assessment",
              emoji: "🧍",
              tag: "Posture",
              description: "Full-body posture and muscular imbalance evaluation.",
              initial: ["Posture & Muscle Examination"],
            },
            {
              title: "Movement Assessment",
              emoji: "🚶",
              tag: "Movement",
              description: "Analysis of walking patterns and functional movement mechanics.",
              initial: ["Gait Examination"],
            },
            {
              title: "Osteopathic Assessment",
              emoji: "🦴",
              tag: "Osteopathy",
              description:
                "Osteopathic examination of the spine, musculature, and visceral tissue.",
              initial: ["Osteopathic Examination for Spine, Muscle & Visceral Tissue"],
            },
            {
              title: "Neurological Assessment",
              emoji: "🧠",
              tag: "Neurology",
              description: "Neural examination to identify nerve involvement and dysfunction.",
              initial: ["Neural Examination"],
            },
          ]}
        />
      }
    />
  ),
});
