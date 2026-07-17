import { SITE, absoluteUrl } from "@/config/site";

export interface SeoHeadInput {
  title: string;
  description: string;
  canonical?: string;
  ogType?: "website" | "article" | "profile";
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  twitterImageAlt?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleAuthor?: string;
  articleSection?: string;
  articleTags?: string[];
}

export function createSeoHead({
  title,
  description,
  canonical,
  ogType = "website",
  ogImage = SITE.logo,
  ogImageAlt,
  keywords,
  jsonLd,
  twitterImageAlt,
  articlePublishedTime,
  articleModifiedTime,
  articleAuthor,
  articleSection,
  articleTags,
}: SeoHeadInput) {
  const resolvedCanonical = canonical ? absoluteUrl(canonical) : absoluteUrl();
  const resolvedImage = ogImage.startsWith("http") ? ogImage : absoluteUrl(ogImage);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow" },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: resolvedCanonical },
      { property: "og:image", content: resolvedImage },
      ...(ogImageAlt ? [{ property: "og:image:alt", content: ogImageAlt }] : []),
      { property: "og:site_name", content: SITE.name },
      ...(articlePublishedTime
        ? [{ property: "article:published_time", content: articlePublishedTime }]
        : []),
      ...(articleModifiedTime
        ? [{ property: "article:modified_time", content: articleModifiedTime }]
        : []),
      ...(articleAuthor ? [{ property: "article:author", content: articleAuthor }] : []),
      ...(articleSection ? [{ property: "article:section", content: articleSection }] : []),
      ...(articleTags ? articleTags.map((tag) => ({ property: "article:tag", content: tag })) : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: resolvedImage },
      ...(twitterImageAlt ? [{ name: "twitter:image:alt", content: twitterImageAlt }] : []),
    ],
    links: [{ rel: "canonical", href: resolvedCanonical }],
    scripts: jsonLd
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify(jsonLd),
          },
        ]
      : [],
  };
}
