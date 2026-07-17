import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import StickyCallButton from "../components/layout/StickyCallButton";
import { CONTACT, SITE } from "../config/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <meta name="robots" content="noindex, follow" />
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Precision Chiropractic & Spine Clinic | Ahmedabad" },
      {
        name: "description",
        content:
          "Evidence-based chiropractic care, physiotherapy, and pain management in South Bopal, Ahmedabad. Personalized non-surgical treatment for back pain, neck pain, sciatica, and more.",
      },
      { name: "author", content: "Precision Chiropractic & Spine Clinic" },
      { property: "og:site_name", content: "Precision Chiropractic & Spine Clinic" },
      { property: "og:type", content: "website" },
      // Fallback OG/Twitter tags — only surface on routes that don't call
      // createSeoHead() (e.g. the 404 page). TanStack Router dedupes meta
      // tags by name/property, so every real page's own createSeoHead()
      // values below always take precedence over these; no duplicates.
      { property: "og:title", content: "Precision Chiropractic & Spine Clinic | Ahmedabad" },
      {
        property: "og:description",
        content:
          "Evidence-based chiropractic care, physiotherapy, and pain management in South Bopal, Ahmedabad.",
      },
      { property: "og:image", content: `${SITE.url}${SITE.logo}` },
      { property: "og:url", content: SITE.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Precision Chiropractic & Spine Clinic | Ahmedabad" },
      {
        name: "twitter:description",
        content:
          "Evidence-based chiropractic care, physiotherapy, and pain management in South Bopal, Ahmedabad.",
      },
      { name: "twitter:image", content: `${SITE.url}${SITE.logo}` },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo.png", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          name: SITE.name,
          description: SITE.description,
          url: SITE.url,
          image: `${SITE.url}${SITE.logo}`,
          logo: `${SITE.url}${SITE.logo}`,
          telephone: CONTACT.phoneDisplay,
          email: CONTACT.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: CONTACT.address.streetAddress,
            addressLocality: CONTACT.address.locality,
            addressRegion: CONTACT.address.region,
            postalCode: CONTACT.address.postalCode,
            addressCountry: CONTACT.address.country,
          },
          openingHours: CONTACT.hours.openingSchema,
          sameAs: [CONTACT.social.facebook, CONTACT.social.instagram, CONTACT.social.youtube],
          medicalSpecialty: ["Chiropractic", "Physiotherapy", "PainManagement"],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">   {/* ← Improved language tag */}
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col min-h-screen">
        {/* Skip to main content link - Good for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary-600 focus:text-white focus:px-4 focus:py-2 focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Skip to main content
        </a>

        <Navbar />

        {/* Main landmark + id for skip link */}
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>

        <Footer />
        <StickyCallButton />
      </div>
    </QueryClientProvider>
  );
}
