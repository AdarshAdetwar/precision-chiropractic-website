import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import TreatmentSections from "@/components/services/TreatmentSections";
import { getCoreService } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

const service = getCoreService("pain-management")!;

export const Route = createFileRoute("/services/pain-management")({
  head: () =>
    createSeoHead({
      title: service.seoTitle,
      description: service.seoDescription,
      canonical: `/services/${service.slug}`,
      ogType: "article",
      keywords: "pain management Ahmedabad, non-surgical pain relief, chronic pain treatment",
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
          parentSlug="pain-management"
          variant="tabs"
          sectionTag="Our Pain Management Services"
          heading="Targeted care, organized by pain type"
          subheading="Explore our full range of non-surgical pain management services, grouped by focus area. Tap any service to learn more."
          slugOverrides={{
            "Acute to Subacute Spinal Disorder": "acute-subacute-spinal-disorder",
          }}
          groups={[
            {
              title: "Spinal Pain Management",
              emoji: "🦴",
              tag: "Spine",
              description: "Care for chronic, acute, and subacute spinal pain conditions.",
              initial: ["Chronic Spinal Disorder", "Acute to Subacute Spinal Disorder"],
            },
            {
              title: "Joint Pain Management",
              emoji: "🦵",
              tag: "Joints",
              description: "Relief and functional recovery for painful joint conditions.",
              initial: ["Joint Disorder"],
            },
            {
              title: "Lifestyle & Occupational Care",
              emoji: "🧘",
              tag: "Lifestyle",
              description: "Managing pain caused by stress, posture, and workplace strain.",
              initial: ["Stress Management", "Occupational Hazard Management"],
            },
          ]}
        />
      }
    />
  ),
});
