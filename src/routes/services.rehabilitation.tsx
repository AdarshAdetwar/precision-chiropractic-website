import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import TreatmentSections from "@/components/services/TreatmentSections";
import { getCoreService } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

const service = getCoreService("rehabilitation")!;

export const Route = createFileRoute("/services/rehabilitation")({
  head: () =>
    createSeoHead({
      title: service.seoTitle,
      description: service.seoDescription,
      canonical: `/services/${service.slug}`,
      ogType: "article",
      keywords: "rehabilitation Ahmedabad, physiotherapy rehab, sports rehab Ahmedabad",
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
          parentSlug="rehabilitation"
          variant="steps"
          sectionTag="Our Rehabilitation Programs"
          heading="Structured recovery, built around your goals"
          subheading="Explore our full range of rehabilitation programs. Tap any program to learn more about our approach."
          groups={[
            {
              title: "Exercise Therapy",
              emoji: "🏋️",
              tag: "Exercise",
              description:
                "Guided, progressive programs to restore strength, mobility, posture, and long-term function.",
              initial: [
                "Corrective Exercise",
                "Strength Training",
                "Mobility Training",
                "Posture Correction",
              ],
              extra: [
                "Gait Training",
                "Endurance Exercises",
                "Weight Management",
                "Ergonomic Advice",
              ],
            },
          ]}
        />
      }
    />
  ),
});
