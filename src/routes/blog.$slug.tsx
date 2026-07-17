import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Phone, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createSeoHead } from "@/lib/seo";
import Breadcrumbs from "../components/Breadcrumbs";
import { CONTACT } from "@/config/site";
import {
  getBlogDetailViewModel,
  getBlogSlug,
  getBlogSeoData,
  getBlogImageAlt,
  getBlogRelatedService,
} from "@/lib/blog-content";
import { MDXContent } from "@content-collections/mdx/react";

type TocItem = {
  id: string;
  label: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

function formatBlogDate(value: string) {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function estimateReadTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));

  return `${minutes} min read`;
}

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getTableOfContents(content: string): TocItem[] {
  return (content ?? "")
    .split(/\r?\n/)
    .map((line) => line.match(/^##\s+(.+)$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map((match) => match[1].trim())
    .filter((heading) => !/faq|appointment|book an appointment/i.test(heading))
    .map((heading) => ({ id: slugifyHeading(heading), label: heading }));
}

function extractFaqItems(content: string): FaqItem[] {
  const lines = (content ?? "").split(/\r?\n/);
  const faqLines: string[] = [];
  let inFaqSection = false;
  let faqLevel = 0;

  lines.forEach((line) => {
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);

    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim().toLowerCase();

      if (headingText.includes("faq")) {
        inFaqSection = true;
        faqLevel = level;
        return;
      }

      if (inFaqSection && level <= faqLevel) {
        inFaqSection = false;
      }
    }

    if (inFaqSection) {
      faqLines.push(line);
    }
  });

  const items: FaqItem[] = [];
  let currentQuestion: string | null = null;
  let currentAnswer: string[] = [];

  const flushItem = () => {
    const answer = currentAnswer.join(" ").trim();
    if (currentQuestion && answer) {
      items.push({ question: currentQuestion, answer });
    }
    currentQuestion = null;
    currentAnswer = [];
  };

  faqLines.forEach((line) => {
    const bulletMatch = line.match(/^\s*[-*]\s+(.+)$/);
    const formattedMatch = line.match(/^\s*[-*]\s+\*\*(.+?)\*\*\s*[:\-]\s*(.+)$/);
    const simpleMatch = line.match(/^\s*[-*]\s+(.+?)\s*[:\-]\s*(.+)$/);
    const headingMatch = line.match(/^#{3,4}\s+(.+)$/);

    if (formattedMatch) {
      flushItem();
      currentQuestion = formattedMatch[1].trim();
      currentAnswer = [formattedMatch[2].trim()];
      return;
    }

    if (simpleMatch) {
      flushItem();
      currentQuestion = simpleMatch[1].trim();
      currentAnswer = [simpleMatch[2].trim()];
      return;
    }

    if (headingMatch) {
      flushItem();
      currentQuestion = headingMatch[1].trim();
      currentAnswer = [];
      return;
    }

    if (currentQuestion) {
      const trimmed = line.trim();
      if (trimmed) {
        currentAnswer.push(trimmed);
      }
    }
  });

  flushItem();

  return items;
}

function BlogPostPageRoute() {
  const { slug = "" } = Route.useParams();
  const viewModel = getBlogDetailViewModel(slug);
  const articleContentRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState("");

  if (!viewModel) {
    return <Navigate to="/patient-resources/blog" replace />;
  }

  const { blog, previousBlog, nextBlog, relatedArticles } = viewModel;
  const breadcrumbItems = [
    { label: "Patient Resources", path: "/patient-resources/faq" },
    { label: "Blog", path: "/patient-resources/blog" },
    { label: blog.title },
  ];
  const body = blog.body ?? "";
  const relatedService = getBlogRelatedService(blog);
  const tocItems = useMemo(() => getTableOfContents(blog.content ?? ""), [blog.content]);
  const faqItems = useMemo(() => extractFaqItems(blog.content ?? ""), [blog.content]);

  useEffect(() => {
    const container = articleContentRef.current;

    if (!container) {
      return undefined;
    }

    const headings = Array.from(container.querySelectorAll("h2"));

    headings.forEach((heading, index) => {
      const label = heading.textContent?.trim();

      if (!label) {
        return;
      }

      heading.id = slugifyHeading(label) || `section-${index + 1}`;
      heading.style.scrollMarginTop = "7rem";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection((visibleEntry.target as HTMLElement).id);
        }
      },
      {
        rootMargin: "-15% 0% -55% 0%",
        threshold: [0.2, 0.4, 0.6],
      },
    );

    headings.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  }, [body, blog.title]);

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 scroll-smooth">
      <section className="bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-10">
          <Breadcrumbs
            items={breadcrumbItems}
            className="mb-6 [&_a]:text-primary-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_ol]:text-primary-200/80 [&_svg]:text-primary-300/60"
          />

          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-primary-100/90">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 font-semibold tracking-[0.2em] text-teal-300 uppercase">
              {blog.category}
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h1 className="max-w-4xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                {blog.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-primary-100/90">
                {blog.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-primary-100/90">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                  <User size={16} className="text-teal-300" /> {blog.author}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                  <Calendar size={16} className="text-teal-300" /> {formatBlogDate(blog.date)}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                  <Clock size={16} className="text-teal-300" /> {estimateReadTime(blog.content)}
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-2xl shadow-black/10 backdrop-blur-sm">
              <img
                src={blog.coverImage || "/images/blog/cover-placeholder.svg"}
                alt={getBlogImageAlt(blog.title, blog.category)}
                className="h-[280px] w-full rounded-[1.5rem] object-cover sm:h-[340px] lg:h-[380px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="min-w-0">
            <div ref={articleContentRef} className="mx-auto w-full max-w-[680px]">
              <div className="prose prose-neutral max-w-none prose-headings:font-heading prose-headings:font-semibold prose-h1:text-[2rem] prose-h1:leading-tight prose-h1:text-neutral-950 prose-h1:mt-0 prose-h2:mt-14 prose-h2:scroll-mt-28 prose-h2:pt-6 prose-h2:text-[1.55rem] prose-h2:leading-snug prose-h2:text-neutral-900 prose-h2:before:mb-5 prose-h2:before:block prose-h2:before:h-px prose-h2:before:w-16 prose-h2:before:bg-neutral-200/80 prose-h2:before:content-[''] prose-h3:mt-9 prose-h3:text-[1.15rem] prose-h3:text-neutral-900 prose-p:mt-0 prose-p:mb-6 prose-p:text-[1.02rem] prose-p:leading-8 prose-p:text-neutral-700 prose-a:text-primary-700 prose-a:no-underline prose-a:hover:text-primary-800 prose-ul:mt-6 prose-ul:space-y-3 prose-ul:pl-6 prose-ol:mt-6 prose-ol:space-y-3 prose-ol:pl-6 prose-li:leading-7 prose-li:text-neutral-700 prose-blockquote:my-8 prose-blockquote:rounded-r-2xl prose-blockquote:border-l-4 prose-blockquote:border-primary-600 prose-blockquote:bg-primary-50/70 prose-blockquote:px-5 prose-blockquote:py-4 prose-blockquote:text-[1.01rem] prose-blockquote:leading-8 prose-blockquote:text-neutral-800 prose-hr:my-12 prose-hr:border-neutral-200 prose-pre:overflow-x-auto prose-pre:rounded-[1.25rem] prose-pre:border prose-pre:border-white/10 prose-pre:bg-neutral-900 prose-pre:p-5 prose-pre:text-[0.95rem] prose-pre:leading-7 prose-pre:text-neutral-100 prose-img:my-8 prose-img:rounded-[1.5rem] prose-img:border prose-img:border-neutral-200 prose-table:w-full prose-table:overflow-hidden prose-table:rounded-2xl prose-th:bg-neutral-100 prose-th:p-3 prose-td:p-3 prose-td:align-top">
                <MDXContent code={body} />
              </div>
            </div>

            {faqItems.length > 0 ? (
              <section className="mx-auto mt-12 max-w-[680px] rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-primary-700">
                    FAQ
                  </span>
                </div>
                <h2 className="mt-4 font-heading text-2xl font-semibold text-neutral-900">
                  Frequently asked questions
                </h2>
                <div className="mt-6 space-y-3">
                  {faqItems.map((item) => (
                    <details
                      key={item.question}
                      className="group rounded-[1.15rem] border border-neutral-200 bg-neutral-50 p-4"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-neutral-900">
                        <span>{item.question}</span>
                        <ChevronRight
                          size={18}
                          className="shrink-0 text-primary-700 transition-transform group-open:rotate-90"
                        />
                      </summary>
                      <p className="mt-3 text-sm leading-7 text-neutral-700">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {relatedService ? (
              <section className="mx-auto mt-8 max-w-[680px] rounded-[1.5rem] border border-primary-100 bg-white p-5 shadow-sm sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-700">
                  Related Service
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold text-neutral-900">
                  {relatedService.label}
                </h2>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={relatedService.path}
                    className="inline-flex items-center justify-center rounded-full bg-primary-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
                  >
                    Learn More
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-primary-200 bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-100"
                  >
                    Book Appointment
                  </Link>
                </div>
              </section>
            ) : null}

            <section className="mx-auto mt-8 max-w-[680px] rounded-[1.5rem] border border-primary-200/70 bg-gradient-to-br from-white to-primary-50 p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-700">
                    Need help?
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-semibold text-neutral-900">
                    Questions about your symptoms?
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
                  >
                    Book Appointment
                  </Link>
                  <a
                    href={`tel:${CONTACT.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-50"
                  >
                    <Phone size={16} /> Call Now
                  </a>
                </div>
              </div>
            </section>

            <div className="mx-auto mt-10 max-w-[720px] border-t border-neutral-200 pt-8 text-sm text-neutral-600">
              <p>
                This article is intended for educational purposes only and should not replace
                professional medical advice. Always consult a qualified healthcare professional for
                diagnosis and treatment.
              </p>
            </div>

            <div className="mx-auto mt-10 flex max-w-[720px] flex-col gap-4 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-3 sm:flex-row">
                {previousBlog ? (
                  <a
                    href={`/blog/${getBlogSlug(previousBlog.title)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:border-primary-300 hover:text-primary-600"
                  >
                    <ArrowLeft size={16} /> Previous Article
                  </a>
                ) : null}
                {nextBlog ? (
                  <a
                    href={`/blog/${getBlogSlug(nextBlog.title)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:border-primary-300 hover:text-primary-600"
                  >
                    Next Article <ArrowRight size={16} />
                  </a>
                ) : null}
              </div>
              <Link
                to="/patient-resources/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800"
              >
                <ArrowLeft size={16} /> Back to blog
              </Link>
            </div>
          </article>

          <aside
            className="lg:pl-0 lg:sticky
      lg:top-24
      lg:self-start
      lg:max-h-[calc(100vh-7rem)]"
          >
            <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start">
              {tocItems.length > 0 ? (
                <div className="flex min-h-0 flex-col rounded-[1.25rem] border border-neutral-200 bg-white/95 p-3.5 shadow-sm backdrop-blur">
                  <p className="shrink-0 px-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-700">
                    On this page
                  </p>
                  <ul className="mt-2 min-h-0 space-y-0.5 overflow-y-auto pr-1 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-200 [&::-webkit-scrollbar-track]:bg-transparent">
                    {tocItems.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <li key={item.id} className="list-none">
                          <button
                            type="button"
                            onClick={() => {
                              const target = document.getElementById(item.id);
                              if (target) {
                                target.scrollIntoView({ behavior: "smooth", block: "start" });
                                setActiveSection(item.id);
                              }
                            }}
                            className={`w-full rounded-lg px-2.5 py-1.5 text-left text-[13px] leading-5 transition-colors ${isActive ? "bg-primary-50 font-medium text-primary-800" : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"}`}
                          >
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}

              <div className="shrink-0 rounded-[1.25rem] border border-primary-200/70 bg-primary-950 p-4 text-white shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-200">
                  Need help?
                </p>
                <h2 className="mt-2 font-heading text-lg font-semibold">Speak with our team</h2>
                <div className="mt-3 flex flex-col gap-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-white px-3 py-2.5 text-sm font-semibold text-primary-950 transition-colors hover:bg-primary-50"
                  >
                    Book Appointment
                  </Link>
                  <a
                    href={`tel:${CONTACT.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Phone size={16} /> Call Now
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {relatedArticles.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 md:pb-18">
          <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-700">
                  Continue reading
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold text-neutral-900">
                  Related articles
                </h2>
              </div>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {relatedArticles.slice(0, 3).map((item) => (
                <a
                  key={item.title}
                  href={`/blog/${getBlogSlug(item.title)}`}
                  className="block rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-6 transition-colors hover:border-primary-200 hover:bg-white"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-700">
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold leading-snug text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{item.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const viewModel = getBlogDetailViewModel(params.slug);

    if (!viewModel) {
      return createSeoHead({
        title: "Blog Post | Precision Chiropractic & Spine Clinic",
        description:
          "Browse health insights and recovery articles from Precision Chiropractic & Spine Clinic.",
        canonical: "/blog/unknown",
      });
    }

    const { blog } = viewModel;
    const seoData = getBlogSeoData(blog, params.slug);

    return createSeoHead({
      title: seoData.title,
      description: seoData.description,
      canonical: seoData.canonical,
      ogType: seoData.ogType,
      ogImage: seoData.ogImage,
      ogImageAlt: seoData.ogImageAlt,
      keywords: seoData.keywords,
      jsonLd: seoData.jsonLd,
      twitterImageAlt: seoData.twitterImageAlt,
      articlePublishedTime: seoData.articlePublishedTime,
      articleModifiedTime: seoData.articleModifiedTime,
      articleAuthor: seoData.articleAuthor,
      articleSection: seoData.articleSection,
      articleTags: seoData.articleTags,
    });
  },
  component: BlogPostPageRoute,
});
