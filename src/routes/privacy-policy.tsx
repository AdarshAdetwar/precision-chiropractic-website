import { createFileRoute } from "@tanstack/react-router";
import { CONTACT, SITE } from "@/config/site";
import { createSeoHead } from "@/lib/seo";

import Breadcrumbs from "../components/Breadcrumbs";

function PrivacyPolicyPageRoute() {
  const lastUpdated = "January 2026";

  return (
    <>
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 section-tint">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} className="mb-6" />
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-neutral-500 text-sm">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 prose-clinic space-y-10">
          <p className="text-neutral-600 leading-relaxed">
            {SITE.name} (&quot;we&quot;, &quot;our&quot;, &quot;the clinic&quot;) is committed to
            protecting the privacy and confidentiality of every person who visits our website or
            attends our clinic. This Privacy Policy explains what information we collect, how we use
            it, and the choices you have. By using our website or engaging our services, you agree
            to the practices described below.
          </p>

          <Section title="1. Information We Collect">
            <p>We collect information in the following ways:</p>
            <ul>
              <li>
                <strong>Information you provide directly</strong> — such as your name, phone number,
                email address, age, and a brief description of your concern when you submit an
                enquiry, request an appointment, or contact us via phone, WhatsApp, or email.
              </li>
              <li>
                <strong>Clinical information</strong> — collected only during in-clinic
                consultations. This includes your medical history, current symptoms, examination
                findings, imaging reports you share with us, and treatment notes. Clinical
                information is stored in secure patient records, not on this website.
              </li>
              <li>
                <strong>Technical information</strong> — including your device type, browser,
                approximate location, and pages visited, gathered automatically through cookies and
                analytics tools (see sections 4 and 5).
              </li>
            </ul>
          </Section>

          <Section title="2. Contact Information You Share">
            <p>
              When you call, WhatsApp, email, or use our contact form, we use the details you share
              solely to respond to your enquiry, confirm appointments, send reminders, and answer
              follow-up questions. We do not sell, rent, or trade your contact information to third
              parties.
            </p>
          </Section>

          <Section title="3. Appointment Enquiries">
            <p>
              Details submitted through our appointment enquiry channels — your name, contact
              number, preferred time, and reason for consultation — are shared only with the front
              desk and treating clinician. Enquiry records are retained for a reasonable period to
              provide continuity of care and are handled with the same confidentiality as any
              medical record.
            </p>
          </Section>

          <Section title="4. Cookies">
            <p>
              Our website uses a small number of cookies and similar technologies to keep the site
              working correctly, remember your preferences, and understand how visitors use our
              pages. Most browsers let you refuse or delete cookies through their settings.
              Disabling cookies may affect certain website features but will not prevent you from
              contacting the clinic.
            </p>
          </Section>

          <Section title="5. Analytics">
            <p>
              We use privacy-respecting analytics to measure aggregate website traffic — for
              example, which pages are most visited and how visitors reach us. Analytics data is
              collected in a form that does not personally identify you and is used only to improve
              the content and performance of the site.
            </p>
          </Section>

          <Section title="6. Third-Party Services">
            <p>
              Our website may embed content from trusted third-party providers, such as Google Maps
              for directions and WhatsApp for messaging. These providers may collect information
              according to their own privacy policies, which we encourage you to review. We share
              personal information with third parties only when necessary to provide a service you
              have requested, or when required by law.
            </p>
          </Section>

          <Section title="7. Data Security">
            <p>
              We take reasonable technical and organisational measures to protect the information we
              hold, including access controls, secure storage of clinical records, and staff
              confidentiality obligations. While no system can be guaranteed 100% secure, we
              regularly review our practices to reduce the risk of unauthorised access, loss, or
              disclosure.
            </p>
          </Section>

          <Section title="8. Your Rights">
            <p>You have the right to:</p>
            <ul>
              <li>Request access to the personal information we hold about you.</li>
              <li>Ask us to correct information that is inaccurate or incomplete.</li>
              <li>
                Request deletion of your personal information, subject to any legal or medical
                record-keeping obligations we must comply with.
              </li>
              <li>Withdraw consent for optional communications such as appointment reminders.</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us using the details in section 11.
            </p>
          </Section>

          <Section title="9. Children's Privacy">
            <p>
              Our services are available to patients of all ages, but our website is not directed at
              children under 13, and we do not knowingly collect personal information from children
              through the website. When a minor attends the clinic, we engage with a parent or legal
              guardian for all clinical decisions and record-keeping. If you believe a child has
              provided information through the website, please contact us so we can promptly remove
              it.
            </p>
          </Section>

          <Section title="10. Updates to This Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our
              practices, technology, or legal requirements. The &quot;Last updated&quot; date at the
              top of this page indicates when the policy was most recently revised. Continued use of
              our website or services after an update constitutes acceptance of the revised policy.
            </p>
          </Section>

          <Section title="11. Contact Us">
            <p>
              If you have any questions about this Privacy Policy or how we handle your information,
              please contact us:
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

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    createSeoHead({
      title: `Privacy Policy | ${SITE.name}`,
      description: `How ${SITE.name} in South Bopal, Ahmedabad collects, uses, and protects your personal and health information.`,
      canonical: "/privacy-policy",
      ogType: "website",
      keywords: "privacy policy chiropractic clinic, medical privacy Ahmedabad",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Privacy Policy",
        url: `${SITE.url}/privacy-policy`,
      },
    }),
  component: PrivacyPolicyPageRoute,
});
