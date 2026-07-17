import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Accessible breadcrumb navigation. The visible list is rendered here;
 * consumers should also pass a matching BreadcrumbList schema (built with
 * buildBreadcrumbSchema below) into their route's createSeoHead({ jsonLd })
 * call so the same breadcrumb trail reaches search engines.
 */
export default function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-neutral-500">
        <li className="flex items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-primary-600 transition-colors"
          >
            <Home size={14} aria-hidden />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              <ChevronRight size={14} className="text-neutral-400" aria-hidden />
              {isLast || !item.path ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="font-medium text-neutral-700"
                >
                  {item.label}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-primary-600 transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Build a schema.org BreadcrumbList JSON-LD object matching the visible list.
 * Home is auto-prepended so callers only pass the trailing crumbs.
 */
export function buildBreadcrumbSchema(items: BreadcrumbItem[], siteUrl: string) {
  const list = [{ label: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.path ? `${siteUrl}${item.path}` : undefined,
    })),
  };
}
