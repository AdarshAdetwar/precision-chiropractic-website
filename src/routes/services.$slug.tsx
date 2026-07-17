import { createFileRoute, useParams } from "@tanstack/react-router";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import StubPage from "@/components/StubPage";
import { getCoreService } from "@/data/service-details";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

function ServiceDetailPageRoute() {
  return (
    <StubPage
      title="Service Details"
      description="Detailed information about this treatment coming soon."
    />
  );
}

function ServiceSlugRoute() {
  const { slug } = useParams({ from: "/services/$slug" });
  const core = getCoreService(slug);
  if (core) {
    // Safety net — static peer routes normally win for the 5 core slugs.
    return <ServiceDetailLayout service={core} />;
  }
  // Fallback for legacy service slugs (physiotherapy, back-pain-treatment, etc.).
  return <ServiceDetailPageRoute />;
}

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const core = getCoreService(params.slug);
    if (!core) {
      const head = createSeoHead({
        title: "Service | Precision Chiropractic & Spine Clinic",
        description: "Explore our chiropractic and spine care services in Ahmedabad.",
        canonical: `/services/${params.slug}`,
        ogType: "article",
      });
      // This slug has no real content (StubPage fallback) — keep it out of search results.
      return {
        ...head,
        meta: head.meta.map((m) =>
          "name" in m && m.name === "robots" ? { name: "robots", content: "noindex, follow" } : m,
        ),
      };
    }

    return createSeoHead({
      title: core.seoTitle,
      description: core.seoDescription,
      canonical: `/services/${core.slug}`,
      ogType: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: core.title,
        url: `${SITE.url}/services/${core.slug}`,
      },
    });
  },
  component: ServiceSlugRoute,
});
