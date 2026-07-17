import { createFileRoute } from "@tanstack/react-router";
import { CONTACT, SITE } from "@/config/site";
import { createSeoHead } from "@/lib/seo";

import Breadcrumbs from "../components/Breadcrumbs";

function TermsPageRoute() {
  const lastUpdated = "January 2026";

  return (
    <>
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 section-tint">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} className="mb-6" />
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-neutral-500 text-sm">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
          <p className="text-neutral-600 leading-relaxed">
            These Terms &amp; Conditions govern your use of the {SITE.name} website and describe the
            general terms on which we provide clinical services. By accessing the website or
            engaging our services, you agree to be bound by these terms. Please read them carefully.
          </p>

          <Section title="1. Website Usage">
            <p>
              You may use this website for personal, non-commercial purposes to learn about our
              clinic, services, and clinicians, and to contact us for an appointment. You agree not
              to misuse the website — including attempting to gain unauthorised access, disrupting
              its operation, uploading harmful content, or scraping information for commercial
              purposes. We reserve the right to restrict access if the site is used in breach of
              these terms.
            </p>
          </Section>

          <Section title="2. Medical Disclaimer">
            <p>
              The information on this website — including descriptions of conditions, treatments,
              and articles — is provided for general educational purposes only. It is not a
              substitute for professional medical advice, diagnosis, or treatment. Always seek the
              guidance of a qualified healthcare provider with any questions you may have about a
              medical condition. Never disregard professional advice or delay seeking it because of
              something you have read on this website. Individual results from any treatment can
              vary and are never guaranteed.
            </p>
          </Section>

          <Section title="3. Appointment Policy">
            <p>
              Appointments are booked on a first-come, first-served basis and confirmed by our front
              desk. We ask patients to:
            </p>
            <ul>
              <li>Arrive 10 minutes early for the first visit to complete intake forms.</li>
              <li>
                Provide at least 4 hours&apos; notice if you need to reschedule or cancel, so we can
                offer the slot to another patient.
              </li>
              <li>Bring any relevant imaging, reports, or a current list of medications.</li>
            </ul>
            <p>
              Repeated no-shows may result in a request for advance confirmation before future
              appointments. Fees, when applicable, are communicated at the time of booking.
            </p>
          </Section>

          <Section title="4. Limitation of Liability">
            <p>
              We take reasonable care to ensure that information on this website is accurate and up
              to date, but we make no warranties of any kind, express or implied, regarding
              completeness, accuracy, or availability. To the fullest extent permitted by law,{" "}
              {SITE.name} and its clinicians are not liable for any indirect, incidental, or
              consequential loss or damage arising from your use of the website. Nothing in these
              terms limits liability that cannot be excluded under applicable law.
            </p>
          </Section>

          <Section title="5. Intellectual Property">
            <p>
              All content on this website — including text, graphics, logos, photographs,
              illustrations, and the {SITE.name} name and mark — is owned by or licensed to the
              clinic and is protected by applicable intellectual property laws. You may view and
              print content for personal, non-commercial use. Any other reproduction, distribution,
              modification, or commercial use requires our prior written permission.
            </p>
          </Section>

          <Section title="6. External Links">
            <p>
              Our website may link to external websites operated by third parties — for example,
              maps, review platforms, or educational resources. These links are provided for
              convenience only. We do not endorse and are not responsible for the content, accuracy,
              or privacy practices of any linked site. Accessing external links is at your own
              discretion.
            </p>
          </Section>

          <Section title="7. Governing Law">
            <p>
              These Terms &amp; Conditions are governed by and construed in accordance with the laws
              of India. Any dispute arising in connection with the website or our services is
              subject to the exclusive jurisdiction of the courts of Ahmedabad, Gujarat.
            </p>
          </Section>

          <Section title="8. Contact Information">
            <p>
              For questions about these Terms &amp; Conditions, or for anything else, please reach
              out:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a className="text-primary-600 hover:underline" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a className="text-primary-600 hover:underline" href={`tel:${CONTACT.phone}`}>
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <strong>Address:</strong> {CONTACT.address.full}
              </li>
            </ul>
          </Section>
        </div>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-heading font-bold text-xl md:text-2xl text-neutral-900 mb-3">{title}</h2>
      <div className="text-neutral-600 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-primary-600">
        {children}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/terms")({
  head: () =>
    createSeoHead({
      title: `Terms & Conditions | ${SITE.name}`,
      description: `Terms of use for the ${SITE.name} website and services offered at our South Bopal, Ahmedabad clinic.`,
      canonical: "/terms",
      ogType: "website",
      keywords: "website terms, medical disclaimer, clinic appointment policy",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Terms & Conditions",
        url: `${SITE.url}/terms`,
      },
    }),
  component: TermsPageRoute,
});
