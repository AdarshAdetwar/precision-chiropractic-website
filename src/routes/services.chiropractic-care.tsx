import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import ChiropracticTreatments from "@/components/services/ChiropracticTreatments";
import { getCoreService } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

const service = getCoreService("chiropractic-care")!;

export const Route = createFileRoute("/services/chiropractic-care")({
  head: () =>
    createSeoHead({
      title: service.seoTitle,
      description: service.seoDescription,
      canonical: `/services/${service.slug}`,
      ogType: "article",
      keywords: "chiropractic care Ahmedabad, spinal adjustment Ahmedabad, non-surgical spine care",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: service.title,
        url: `${SITE.url}/services/${service.slug}`,
      },
    }),
  component: () => (
    <ServiceDetailLayout service={service} categoriesSlot={<ChiropracticTreatments />} />
  ),
});
