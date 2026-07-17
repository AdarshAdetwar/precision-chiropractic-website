import { allBlogs } from "content-collections";
import { SITE, absoluteUrl } from "@/config/site";

export type BlogPost = (typeof allBlogs)[number];

export type BlogArticle = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
  isFeatured?: boolean;
};

export type BlogListingViewModel = {
  featuredArticle: BlogArticle | null;
  articles: BlogArticle[];
  categories: string[];
};

export type BlogDetailViewModel = {
  blog: BlogPost;
  previousBlog: BlogPost | null;
  nextBlog: BlogPost | null;
  relatedArticles: BlogPost[];
};

function formatBlogDate(value: string) {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function estimateReadTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));

  return `${minutes} min read`;
}

export function getBlogReadTime(blog: BlogPost) {
  const readingTime = blog.readingTime?.trim();

  if (readingTime) {
    return readingTime;
  }

  return estimateReadTime(blog.content ?? "");
}

export function getBlogRelatedService(blog: BlogPost) {
  const label = blog.relatedService?.trim();

  if (!label) {
    return null;
  }

  return {
    label,
    path: resolveRelatedPath(label),
  };
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function toBlogArticle(blog: BlogPost, isFeatured = false): BlogArticle {
  return {
    title: blog.title,
    excerpt: blog.description,
    category: blog.category,
    date: formatBlogDate(blog.date),
    readTime: getBlogReadTime(blog),
    image: blog.coverImage,
    slug: getBlogSlug(blog),
    isFeatured,
  };
}

function truncateText(value: string, maxLength = 155) {
  const normalized = value.replace(/\s+/g, " ").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}

function resolveRelatedPath(relatedService: string) {
  const normalized = relatedService.toLowerCase();

  if (normalized.includes("chiropractic")) {
    return "/services/chiropractic-care";
  }

  if (normalized.includes("pain")) {
    return "/services/pain-management";
  }

  if (normalized.includes("rehab") || normalized.includes("rehabilitation")) {
    return "/services/rehabilitation";
  }

  if (normalized.includes("manual")) {
    return "/services/manual-therapy";
  }

  if (normalized.includes("assess")) {
    return "/services/assessment";
  }

  return "/patient-resources/faq";
}

function buildBreadcrumbSchema(items: Array<{ label: string; path?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.path ? absoluteUrl(item.path) : absoluteUrl(),
    })),
  };
}

function buildMedicalArticleSchema(blog: BlogPost, canonicalPath: string) {
  const description = truncateText(blog.description, 160);

  return {
    "@context": "https://schema.org",
    "@type": "MedicalArticle",
    headline: blog.title,
    name: blog.title,
    description,
    url: absoluteUrl(canonicalPath),
    image: [absoluteUrl(blog.coverImage || SITE.logo)],
    articleSection: blog.category,
    keywords: blog.keywords.join(", "),
    author: {
      "@type": "Person",
      name: blog.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(SITE.logo),
      },
    },
    datePublished: blog.date,
    dateModified: blog.date,
    inLanguage: "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(canonicalPath),
    },
    about: {
      "@type": "MedicalCondition",
      name: blog.category,
    },
  };
}

export function getAllBlogs() {
  return [...allBlogs].sort(
    (firstBlog, secondBlog) => Date.parse(secondBlog.date) - Date.parse(firstBlog.date),
  );
}

export function getBlogSlug(value: string | { title: string; slug?: string | null }) {
  const normalizedValue = typeof value === "string" ? value : (value.slug ?? value.title);

  return createSlug(normalizedValue);
}

export function getBlogCanonicalPath(blog: BlogPost | string) {
  const title = typeof blog === "string" ? blog : blog.title;

  return `/blog/${getBlogSlug(title)}`;
}

export function getBlogImageAlt(title: string, category: string) {
  return `${title} — ${category} article from ${SITE.name}`;
}

export function getBlogListingViewModel(blogs: BlogPost[] = getAllBlogs()): BlogListingViewModel {
  const sortedBlogs = [...blogs].sort(
    (firstBlog, secondBlog) => Date.parse(secondBlog.date) - Date.parse(firstBlog.date),
  );

  const featuredBlog = sortedBlogs[0] ?? null;
  const featuredArticle = featuredBlog ? toBlogArticle(featuredBlog, true) : null;
  const articles = sortedBlogs.slice(1).map((blog) => toBlogArticle(blog));
  const categories = [
    "All",
    ...Array.from(new Set(sortedBlogs.map((blog) => blog.category).filter(Boolean))),
  ];

  return {
    featuredArticle,
    articles,
    categories,
  };
}

export function getBlogArticles(): BlogArticle[] {
  const { featuredArticle, articles } = getBlogListingViewModel();

  return featuredArticle ? [featuredArticle, ...articles] : articles;
}

export function getBlogBySlug(slug: string) {
  return (
    getAllBlogs().find((blog) => getBlogSlug(blog) === slug || blog._meta.path === slug) ?? null
  );
}

export function getBlogDetailViewModel(slug: string): BlogDetailViewModel | null {
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return null;
  }

  const blogs = getAllBlogs();
  const currentIndex = blogs.findIndex(
    (item) => getBlogSlug(item) === slug || item._meta.path === slug,
  );
  const previousBlog = currentIndex > 0 ? blogs[currentIndex - 1] : null;
  const nextBlog =
    currentIndex >= 0 && currentIndex < blogs.length - 1 ? blogs[currentIndex + 1] : null;
  const relatedArticles = blogs
    .filter((item) => item.category === blog.category && item.title !== blog.title)
    .slice(0, 2);

  return {
    blog,
    previousBlog,
    nextBlog,
    relatedArticles,
  };
}

export function getBlogListingSeoData() {
  const title = `Blog & Health Articles | ${SITE.name}`;
  const description =
    "Evidence-based articles on spine health, chiropractic care, pain relief, movement, and recovery from Precision Chiropractic & Spine Clinic.";

  return {
    title,
    description: truncateText(description, 155),
    canonical: "/patient-resources/blog",
    ogType: "website" as const,
    ogImage: SITE.logo,
    ogImageAlt: `Blog articles from ${SITE.name}`,
    keywords: "chiropractic blog, spine health articles, chiropractic care Ahmedabad",
    twitterImageAlt: `Blog articles from ${SITE.name}`,
    jsonLd: [
      buildBreadcrumbSchema([
        { label: "Patient Resources", path: "/patient-resources/faq" },
        { label: "Blog", path: "/patient-resources/blog" },
      ]),
    ],
  };
}

export function getBlogSeoData(blog: BlogPost, slug?: string) {
  const canonical = `/blog/${slug ?? getBlogSlug(blog.title)}`;
  const title = `${blog.title} | ${SITE.name}`;
  const description = truncateText(blog.description, 155);

  return {
    title,
    description,
    canonical,
    ogType: "article" as const,
    ogImage: blog.coverImage || SITE.logo,
    ogImageAlt: getBlogImageAlt(blog.title, blog.category),
    keywords: blog.keywords.join(", "),
    articlePublishedTime: blog.date,
    articleModifiedTime: blog.date,
    articleAuthor: blog.author,
    articleSection: blog.category,
    articleTags: blog.keywords,
    twitterImageAlt: getBlogImageAlt(blog.title, blog.category),
    jsonLd: [
      buildBreadcrumbSchema([
        { label: "Patient Resources", path: "/patient-resources/faq" },
        { label: "Blog", path: "/patient-resources/blog" },
        { label: blog.title },
      ]),
      buildMedicalArticleSchema(blog, canonical),
    ],
  };
}
