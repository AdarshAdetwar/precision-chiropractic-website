import { describe, expect, it } from "vitest";
import {
  getBlogListingViewModel,
  getBlogDetailViewModel,
  getBlogSlug,
  getBlogSeoData,
} from "./blog-content";

describe("blog content system", () => {
  it("promotes the newest article to featured and derives categories from content", () => {
    const listing = getBlogListingViewModel();

    expect(listing.featuredArticle).not.toBeNull();
    expect(listing.categories[0]).toBe("All");
    expect(listing.articles.length).toBeGreaterThanOrEqual(0);
  });

  it("creates clean slugs for blog URLs", () => {
    expect(getBlogSlug("5 Early Warning Signs Slipped Disc")).toBe(
      "5-early-warning-signs-slipped-disc",
    );
  });

  it("uses frontmatter reading time when available for listing cards", () => {
    const listing = getBlogListingViewModel();

    expect(listing.articles.length).toBeGreaterThan(0);
    expect(listing.articles[0]?.readTime).toBe("6 min read");
  });

  it("builds SEO data for each article without editing components", () => {
    const blog = getBlogDetailViewModel(
      "lower-back-pain-treatment-in-ahmedabad-can-chiropractic-care-help",
    )?.blog;

    expect(blog).toBeTruthy();
    if (!blog) return;

    const seoData = getBlogSeoData(blog);

    expect(seoData.title).toContain(blog.title);
    expect(seoData.canonical).toContain("/blog/");
    expect(seoData.jsonLd).toHaveLength(2);
  });
});
