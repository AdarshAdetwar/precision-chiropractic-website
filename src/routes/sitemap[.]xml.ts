import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { SITE } from "../config/site";
import { doctors } from "../components/home/Doctors";
import { associates } from "../data/associates";
import { getAllBlogs, getBlogSlug } from "@/lib/blog-content";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const baseUrl = SITE.url;

        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/team", changefreq: "monthly", priority: "0.6" },
          { path: "/doctors", changefreq: "monthly", priority: "0.7" },
          // Individual doctor/associate profile pages — derived from the same
          // data sources the app renders from, so this list can't drift out
          // of sync with what /doctors and /team actually link to.
          ...[...doctors, ...associates].map((d) => ({
            path: d.path,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
          { path: "/services", changefreq: "weekly", priority: "0.9" },
          { path: "/services/chiropractic-care", changefreq: "monthly", priority: "0.9" },
          { path: "/services/pain-management", changefreq: "monthly", priority: "0.9" },
          { path: "/services/rehabilitation", changefreq: "monthly", priority: "0.9" },
          { path: "/services/manual-therapy", changefreq: "monthly", priority: "0.9" },
          { path: "/services/assessment", changefreq: "monthly", priority: "0.9" },
          { path: "/conditions", changefreq: "monthly", priority: "0.7" },
          { path: "/conditions/chiropractic", changefreq: "monthly", priority: "0.7" },
          { path: "/conditions/osteopathy", changefreq: "monthly", priority: "0.7" },
          { path: "/gallery", changefreq: "monthly", priority: "0.5" },
          { path: "/patient-resources/blog", changefreq: "weekly", priority: "0.6" },
          ...getAllBlogs().map((blog) => ({
            path: `/blog/${getBlogSlug(blog.title)}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/patient-resources/faq", changefreq: "monthly", priority: "0.6" },
          { path: "/patient-resources/first-visit", changefreq: "monthly", priority: "0.6" },
          { path: "/contact", changefreq: "monthly", priority: "0.8" },
          { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/terms", changefreq: "yearly", priority: "0.3" },
        ];

        // De-dupe defensively by path in case any future entry (static or
        // data-derived) accidentally repeats a URL already in the list.
        const seen = new Set<string>();
        const uniqueEntries = entries.filter((e) => {
          if (seen.has(e.path)) return false;
          seen.add(e.path);
          return true;
        });

        const urls = uniqueEntries.map((e) =>
          [
            `  <url>`,
            `    <loc>${baseUrl}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
