import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import {
  getBlogListingViewModel,
  getBlogListingSeoData,
  getBlogImageAlt,
} from "@/lib/blog-content";

function BlogPageRoute() {
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();
  const listing = getBlogListingViewModel();
  const featured = listing.featuredArticle;
  const articles = listing.articles;
  const categories = listing.categories;
  const breadcrumbItems = [
    { label: "Patient Resources", path: "/patient-resources/faq" },
    { label: "Blog" },
  ];

  const rest = articles.filter((article) => filter === "All" || article.category === filter);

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
              Patient Resources
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-white">
            Spine Health & <span className="text-teal-300">Recovery Insights</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Evidence-based articles on posture, pain relief, and recovery from our clinical team.
          </p>
        </div>
      </section>

      {/* Cornerstone article */}
      {featured && (
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="section-tag">Start Here</span>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mt-4">
              <div className="rounded-3xl overflow-hidden shadow-hero aspect-[16/11] order-2 lg:order-1">
                <img
                  src={featured.image}
                  alt={getBlogImageAlt(featured.title, featured.category)}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-xs font-semibold bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
                  {featured.category}
                </span>
                <h2 className="font-heading font-bold text-neutral-900 text-2xl md:text-3xl leading-tight mt-4 mb-3">
                  {featured.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={13} /> {featured.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {featured.readTime}
                  </span>
                </div>
                <p className="text-neutral-500 leading-relaxed mb-6">{featured.excerpt}</p>
                <Link to="/blog/$slug" params={{ slug: featured.slug }} className="btn-outline">
                  Read Article <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Article grid — organized by patient concern */}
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {rest.map(({ title, excerpt, category, date, readTime, image, slug }) => (
              <article key={title} className="card overflow-hidden flex h-full flex-col">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary-700 shadow-sm">
                    {category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} /> {date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={13} /> {readTime}
                    </span>
                  </div>
                  <h3 className="mb-3 line-clamp-3 font-heading text-lg font-bold leading-snug text-neutral-900">
                    {title}
                  </h3>
                  <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-500">
                    {excerpt}
                  </p>
                  <div className="mt-5">
                    <Link
                      to="/blog/$slug"
                      params={{ slug }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                    >
                      Read Article <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-center text-neutral-500 text-sm mt-12">
            New articles are added regularly — check back soon, or follow us on social media for
            updates.
          </p>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/patient-resources/blog")({
  head: () => {
    const seoData = getBlogListingSeoData();

    return createSeoHead({
      title: seoData.title,
      description: seoData.description,
      canonical: seoData.canonical,
      ogType: seoData.ogType,
      ogImage: seoData.ogImage,
      ogImageAlt: seoData.ogImageAlt,
      keywords: seoData.keywords,
      twitterImageAlt: seoData.twitterImageAlt,
      jsonLd: seoData.jsonLd,

      // Add these as optional/undefined to satisfy TypeScript
      articlePublishedTime: undefined,
      articleModifiedTime: undefined,
      articleAuthor: undefined,
      articleSection: undefined,
      articleTags: undefined,
    });
  },
  component: BlogPageRoute,
});
