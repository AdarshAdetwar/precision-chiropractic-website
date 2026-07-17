import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";

import { useEffect, useRef, useState } from "react";
import {
  Phone,
  ChevronDown,
  ClipboardList,
  Bone,
  HeartPulse,
  Stethoscope,
  CreditCard,
} from "lucide-react";
import Breadcrumbs, { buildBreadcrumbSchema } from "../components/Breadcrumbs";
import { SITE, CONTACT } from "../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const SITE_URL = SITE.url;

// "Conditions We Treat" is kept as its own array (rather than inlined below)
// so it can be dropped from `faqCategories` later — once dedicated condition
// landing pages exist — without touching any other category or the page UI.
// Each entry carries a `slug` today so a future swap to "read more" links
// re-uses the same identifiers.
const conditionsFaqs = [
  {
    q: "Can chiropractic help sciatica?",
    slug: "sciatica",
    a: "Sciatica — pain radiating along the sciatic nerve into the leg — is often linked to irritation or compression near the lower spine. Chiropractic assessment aims to identify the underlying cause, and treatment may include gentle spinal adjustments, nerve mobilization, and targeted exercises to reduce pressure and improve mobility. Many patients notice gradual relief, though response varies with the severity and duration of symptoms. Your practitioner will confirm suitability after a full evaluation and outline a treatment plan tailored to your condition.",
  },
  {
    q: "Can chiropractic help slip disc (disc herniation)?",
    slug: "slip-disc",
    a: "Chiropractic care is a widely used non-surgical option for managing a slipped or herniated disc. Care typically combines gentle spinal decompression techniques, mobilization, and rehabilitative exercises to ease pressure on the affected disc and surrounding nerves. Outcomes depend on the size and location of the herniation, and how long symptoms have been present. An assessment with imaging review, where available, helps determine whether chiropractic care is appropriate for your specific case or whether referral to a specialist is needed.",
  },
  {
    q: "Can chiropractic help cervical spondylosis?",
    slug: "cervical-spondylosis",
    a: "Cervical spondylosis is age-related wear affecting the discs and joints of the neck. Chiropractic treatment can help manage associated stiffness, pain, and reduced range of motion through gentle mobilization, posture correction, and supportive exercises. It is not a cure for the underlying degenerative changes, but many patients find it helps manage symptoms and maintain function. Your practitioner will assess severity, including any nerve involvement, before recommending a plan suited to your needs.",
  },
  {
    q: "Can chiropractic help lumbar spinal stenosis?",
    slug: "lumbar-spinal-stenosis",
    a: "For lumbar spinal stenosis, chiropractic care can play a supportive role in managing pain, stiffness, and reduced mobility caused by narrowing around the spinal nerves. Treatment usually focuses on gentle mobilization, posture and movement retraining, and exercises that ease nerve pressure without aggressive manipulation. Severe or progressive cases may need co-management with a spine specialist. A thorough assessment helps determine whether chiropractic care alone, or alongside other treatment, is the right approach for you.",
  },
  {
    q: "Can chiropractic help neck pain?",
    slug: "neck-pain",
    a: "Neck pain from poor posture, muscle strain, or joint stiffness often responds well to chiropractic care. Treatment may include manual adjustments, soft-tissue therapy, and exercises to restore mobility and reduce muscle tension. Most patients notice improvement over a course of sessions rather than immediately, and results vary depending on how long the pain has been present and its underlying cause. Your practitioner will assess your neck and posture before recommending a personalized treatment plan.",
  },
  {
    q: "Can chiropractic help lower back pain?",
    slug: "lower-back-pain",
    a: "Lower back pain is one of the most common reasons patients seek chiropractic care. Depending on the cause — muscular strain, joint stiffness, or disc-related irritation — treatment may combine spinal adjustments, mobilization, and corrective exercises. Many patients experience meaningful relief, though the pace of recovery depends on the underlying diagnosis and how long symptoms have persisted. A detailed assessment helps your practitioner build a treatment plan specific to your condition.",
  },
  {
    q: "Can chiropractic help chronic back pain?",
    slug: "chronic-back-pain",
    a: "Chronic back pain — pain lasting more than a few months — can benefit from chiropractic care as part of a broader management plan. Treatment typically focuses on improving mobility, reducing muscle guarding, and strengthening supporting muscles through gradual, structured exercise alongside manual therapy. Because chronic pain often has multiple contributing factors, ongoing or maintenance care is common, and results vary from patient to patient. An initial assessment helps set realistic expectations for your specific situation.",
  },
  {
    q: "Can chiropractic help L4-L5 disc bulge?",
    slug: "l4-l5-disc-bulge",
    a: "An L4-L5 disc bulge can cause lower back pain that sometimes radiates into the leg. Chiropractic care may help by combining gentle spinal decompression, mobilization, and exercises aimed at relieving pressure on the affected level and improving core support. Suitability depends on the degree of bulge and whether there is significant nerve compression, which is why imaging review and a hands-on assessment are important first steps before starting any treatment plan.",
  },
  {
    q: "Can chiropractic help L5-S1 disc bulge?",
    slug: "l5-s1-disc-bulge",
    a: "The L5-S1 level is a common site for disc bulges and can contribute to lower back and leg symptoms. Chiropractic treatment may include targeted mobilization, gentle decompression techniques, and rehabilitative exercises to support the lower spine and reduce nerve irritation. As with any disc-related concern, the right approach depends on severity and any neurological symptoms present, so a full assessment is recommended before treatment begins.",
  },
  {
    q: "Can chiropractic help facet joint syndrome?",
    slug: "facet-joint-syndrome",
    a: "Facet joint syndrome involves irritation of the small joints along the spine and can cause localized stiffness and pain, often worse with certain movements. Chiropractic adjustments and mobilization can help restore normal joint motion, while supporting exercises address muscle imbalances that contribute to the problem. Most patients see gradual improvement over a series of sessions, with the exact plan depending on which spinal level is affected and overall spinal health.",
  },
  {
    q: "Can chiropractic help piriformis syndrome?",
    slug: "piriformis-syndrome",
    a: "Piriformis syndrome occurs when the piriformis muscle irritates the nearby sciatic nerve, causing pain in the buttock and sometimes down the leg. Chiropractic care may include soft-tissue release, joint mobilization, and specific stretching and strengthening exercises to relieve tension on the nerve. Because symptoms can resemble other causes of sciatica, an accurate assessment is important before starting treatment, and recovery time varies between patients.",
  },
  {
    q: "Can chiropractic help office-related back pain?",
    slug: "office-related-back-pain",
    a: "Prolonged sitting and poor desk posture are common contributors to back and neck pain in office workers. Chiropractic care can help relieve current discomfort through adjustments and soft-tissue therapy, while posture correction and simple workstation and stretching advice help address the root cause. Because this pain is often tied to daily habits, most patients benefit from combining in-clinic treatment with changes to how they sit and work through the day.",
  },
];

const faqCategories = [
  {
    category: "Getting Started",
    description: "Everything you need before your appointment.",
    faqs: [
      {
        q: "Do I need a referral from my doctor?",
        a: "No referral is required to visit us. You're welcome to call directly and schedule a consultation. If you've already been referred by a physician, or have existing medical reports, X-rays, or scans, please bring them along — they help our practitioner build a more accurate picture of your condition from the very first visit.",
      },
      {
        q: "What should I expect during my first visit?",
        a: "Your first visit usually includes a detailed discussion of your health history and symptoms, a physical and postural assessment, and — if needed — a recommendation for imaging. Based on this, your practitioner will explain their assessment of your condition and walk you through a proposed treatment plan, so you understand what to expect before any treatment begins.",
      },
      {
        q: "What should I bring to my appointment?",
        a: "Please bring any relevant medical reports, X-rays, MRI or CT scans, and a list of current medications. If you've seen another doctor or specialist for the same issue, prior prescriptions or notes are helpful too. This information lets your practitioner assess your condition more thoroughly and avoid repeating tests unnecessarily.",
      },
      {
        q: "What should I wear during treatment?",
        a: "Comfortable, loose-fitting clothing that allows easy movement is best — similar to what you might wear for light exercise. This makes it easier for your practitioner to assess your posture and movement, and to carry out hands-on treatment where needed.",
      },
      {
        q: "How long does the first consultation take?",
        a: "The first consultation typically takes about 45–60 minutes, allowing enough time for a thorough history, assessment, and discussion of your treatment plan. Follow-up sessions are usually shorter, though exact timing can vary depending on your condition and the treatment being provided.",
      },
      {
        q: "Do you accept walk-in patients?",
        a: "We recommend booking ahead by phone or WhatsApp so we can set aside dedicated time for your assessment, but we'll always try to accommodate walk-ins where our schedule allows. Calling ahead simply helps us reduce your waiting time.",
      },
      {
        q: "Can I book an appointment over the phone?",
        a: "Yes, you can call or WhatsApp us directly to book an appointment. Our team will help you find a slot that suits your schedule and can answer any initial questions you have before your visit.",
      },
      {
        q: "What if I need to reschedule?",
        a: "That's not a problem — just call or message us as early as you can so we can offer your slot to another patient and find a new time that works for you. Consistent attendance does help treatment progress smoothly, so we'll always try to rebook you as soon as possible.",
      },
    ],
  },
  {
    category: "Chiropractic Basics",
    description: "Learn how chiropractic care works.",
    faqs: [
      {
        q: "What is chiropractic care?",
        a: "Chiropractic care is a regulated healthcare discipline focused on diagnosing and treating disorders of the musculoskeletal system, particularly the spine, and how they affect overall function. Practitioners use hands-on techniques such as spinal adjustments and mobilization, alongside exercise and lifestyle guidance, to help relieve pain and improve movement — without medication or surgery.",
      },
      {
        q: "How does chiropractic treatment work?",
        a: "Chiropractic treatment works by assessing how the spine and joints are moving, then using targeted manual techniques to restore more normal motion where it's restricted. This can help reduce irritation to nearby nerves and muscles, ease pain, and support the body's own healing process. Treatment is usually combined with exercises to maintain improvements between sessions.",
      },
      {
        q: "Is chiropractic scientifically supported?",
        a: "Chiropractic care, particularly for common conditions like lower back and neck pain, is supported by a growing body of clinical research and is recognized in several international clinical guidelines as a reasonable first-line, non-surgical option. As with most healthcare approaches, evidence and outcomes can vary by condition, which is why an individual assessment matters.",
      },
      {
        q: "Is chiropractic treatment safe?",
        a: "When performed by a trained and licensed practitioner, chiropractic treatment is considered safe, non-invasive, and drug-free. Techniques are adjusted to suit each patient's age, condition, and bone health, and a thorough assessment is carried out beforehand to screen for anything that would make certain techniques unsuitable.",
      },
      {
        q: "Is chiropractic treatment painful?",
        a: "Most patients find chiropractic treatment comfortable, and many feel immediate relief after an adjustment. Some people experience mild soreness in the treated area for a day or two afterward, similar to the feeling after light exercise. This usually settles quickly on its own — let your practitioner know if any discomfort feels unusual or persists.",
      },
      {
        q: "What happens during a chiropractic adjustment?",
        a: "During an adjustment, your practitioner applies a controlled, precise force to a specific joint to help restore its normal range of motion. You may hear a popping or clicking sound, which is simply gas releasing from the joint and is not a cause for concern. The sensation is usually brief and many patients feel looser immediately afterward.",
      },
      {
        q: "What are the possible side effects?",
        a: "The most commonly reported effect is mild, short-term soreness or fatigue in the treated area, usually resolving within a day or two. Serious complications are rare when treatment is provided by a qualified practitioner following a proper assessment. Your practitioner will discuss what to expect for your specific treatment before you begin.",
      },
      {
        q: "Who should avoid chiropractic care?",
        a: "Chiropractic care isn't suitable for everyone. Certain conditions — such as some spinal fractures, severe osteoporosis, specific infections, or certain cancers affecting the spine — may require a different approach. This is why a detailed health history and assessment are carried out before any treatment, so your practitioner can confirm chiropractic care is appropriate or refer you elsewhere if needed.",
      },
      {
        q: "What are some common myths about chiropractic?",
        a: "Common myths include the ideas that adjustments are always painful, that once you start you must continue forever, or that chiropractic care isn't backed by evidence. In reality, treatment is tailored to the patient, care plans are based on individual response rather than obligation, and many aspects of chiropractic care are supported by clinical research. Discussing any concerns with your practitioner can help clear up misconceptions specific to your situation.",
      },
    ],
  },
  {
    category: "Treatment & Recovery",
    description: "Sessions, safety, recovery & outcomes.",
    faqs: [
      {
        q: "How many chiropractic sessions will I need?",
        a: "The number of sessions varies widely depending on your condition, how long you've had symptoms, and how your body responds to treatment. Some patients notice meaningful relief within a handful of visits, while more chronic or complex conditions may need a longer course of care. Your practitioner will outline an estimated plan after your initial assessment, and adjust it based on your progress.",
      },
      {
        q: "When will I start noticing improvement?",
        a: "Some patients feel relief after their very first session, while others notice gradual improvement over several visits as underlying restrictions and muscle patterns change. Recovery isn't always a straight line, and mild fluctuations are normal. Your practitioner will track your progress at each visit and adjust your plan if things aren't moving as expected.",
      },
      {
        q: "Can chiropractic help avoid surgery?",
        a: "For many musculoskeletal conditions, chiropractic care is used as a conservative, non-surgical option that some patients pursue before considering surgery. Whether it can help you avoid surgery depends on the specific diagnosis, severity, and any red-flag symptoms present. Your practitioner will be upfront if your case looks like it needs surgical opinion rather than conservative care.",
      },
      {
        q: "Is chiropractic better than surgery?",
        a: 'Neither approach is universally "better" — they serve different situations. Chiropractic care is generally suited to musculoskeletal issues without severe nerve damage or structural instability, while surgery may be necessary for certain severe or progressive cases. A proper assessment, including imaging where appropriate, helps determine which path — or combination of both — is right for your specific condition.',
      },
      {
        q: "Can I exercise after treatment?",
        a: "Light activity is usually fine, and your practitioner may even recommend specific exercises as part of your recovery. However, it's best to avoid strenuous exercise or heavy lifting immediately after an adjustment until your body has had time to settle. Your practitioner will give you guidance specific to your treatment and condition.",
      },
      {
        q: "Can I drive after an adjustment?",
        a: "Most patients can drive normally after a chiropractic adjustment, as it doesn't typically cause drowsiness or impaired coordination. If you experience any dizziness, unusual soreness, or discomfort afterward, it's sensible to rest for a few minutes before driving. Mention any concerns to your practitioner so they can advise based on your specific treatment.",
      },
      {
        q: "Will I need maintenance care?",
        a: "Not every patient requires ongoing maintenance care — many complete a course of treatment and return only if symptoms recur. For certain chronic conditions or physically demanding lifestyles, periodic check-ins can help maintain progress and catch small issues early. Whether maintenance care is recommended for you depends on your condition and how you respond to initial treatment.",
      },
      {
        q: "What happens if I miss a session?",
        a: "Missing an occasional session generally won't undo your progress, but consistent attendance does help treatment build momentum, especially in the earlier stages of care. If you miss a session, simply reschedule as soon as you can, and let your practitioner know if symptoms have changed in the meantime.",
      },
    ],
  },
  {
    category: "Conditions We Treat",
    description: "Common spine and joint conditions.",
    // Spread in from `conditionsFaqs` above — remove this line once dedicated
    // condition pages exist, and link to those pages from here instead.
    faqs: conditionsFaqs,
  },
  {
    category: "Cost & Appointments",
    description: "Fees, bookings and clinic information.",
    faqs: [
      {
        q: "How much does chiropractic treatment cost?",
        a: "Treatment cost depends on your diagnosis, the type of care needed, and the number of sessions recommended after your assessment. Rather than a one-size-fits-all price, we provide a clear, itemized estimate once your practitioner has evaluated your condition, so you know what to expect before committing to a plan.",
      },
      {
        q: "How many sessions are usually required?",
        a: "This varies by patient and condition — some people need only a short course of care, while others with longstanding or more complex issues need a longer plan. We avoid quoting a fixed number upfront, since it genuinely depends on your assessment findings and how you respond to early treatment.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept cash, all major debit and credit cards, and UPI payments. If you're considering a multi-session treatment plan, our front desk can walk you through available package options.",
      },
      {
        q: "What are your clinic hours?",
        a: `We're open Monday to Friday, ${CONTACT.hours.weekdays.replace("Mon–Fri: ", "")}, and Saturday, ${CONTACT.hours.saturday.replace("Sat: ", "")}. We're closed on Sundays. You can call or WhatsApp anytime to check availability for the next open slot.`,
      },
      {
        q: "Do I need an appointment?",
        a: "We recommend booking an appointment so we can reserve enough time for a proper assessment, but we'll do our best to accommodate walk-ins when our schedule permits. Calling ahead is the most reliable way to secure your preferred time.",
      },
      {
        q: "Can I cancel or reschedule?",
        a: "Yes — simply call or message us as soon as you know, and we'll help you find a new slot. Giving us as much notice as possible lets us offer your original slot to another patient waiting for care.",
      },
      {
        q: "How can I contact the clinic?",
        a: `You can reach us by phone or WhatsApp at ${PHONE_DISPLAY}, or by email at ${CONTACT.email}. Our front desk is happy to help with booking, general questions, or anything you'd like to know before your visit.`,
      },
      {
        q: "Is emergency treatment available?",
        a: "Chiropractic care is not intended for medical emergencies. If you're experiencing severe symptoms such as loss of bladder or bowel control, sudden weakness, or significant trauma, please seek immediate care at your nearest emergency department. For urgent but non-emergency concerns during clinic hours, call us and we'll try to accommodate you as soon as possible.",
      },
    ],
  },
];

// Icon shown next to each category in the sidebar / mobile nav. Kept as a
// lookup by category name (rather than inlined in `faqCategories` above) so
// that data array stays plain data — no JSX/components mixed in.
const categoryIcons: Record<string, typeof ClipboardList> = {
  "Getting Started": ClipboardList,
  "Chiropractic Basics": Bone,
  "Treatment & Recovery": HeartPulse,
  "Conditions We Treat": Stethoscope,
  "Cost & Appointments": CreditCard,
};

const categorySlug = (category: string) => `faq-${category.replace(/\s+/g, "-").toLowerCase()}`;

// Module-scope so Route.head() (below) and the page component can share the
// same breadcrumb data and JSON-LD — head() cannot see component-local state.
const breadcrumbItems = [
  { label: "Patient Resources", path: "/patient-resources/faq" },
  { label: "FAQ" },
];

const faqJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((c) =>
      c.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    ),
  },
  buildBreadcrumbSchema(breadcrumbItems, SITE_URL),
];

function FAQPageRoute() {
  const [openKey, setOpenKey] = useState<string | null>("Getting Started-0");
  const [activeCategory, setActiveCategory] = useState<string>(faqCategories[0].category);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isClickScrolling = useRef(false);
  const clickScrollTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Scrollspy: the sidebar / mobile nav highlights whichever category
  // section is currently at the top of the viewport.
  useEffect(() => {
    const sections = Object.values(sectionRefs.current).filter(Boolean) as HTMLDivElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        setActiveCategory((current) => {
          const visible = entries.filter((entry) => entry.isIntersecting);
          if (visible.length === 0) return current;
          const topMost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
          );
          return topMost.target.getAttribute("data-category") ?? current;
        });
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToCategory = (category: string) => {
    const el = sectionRefs.current[category];
    if (!el) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    isClickScrolling.current = true;
    setActiveCategory(category);
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

    clearTimeout(clickScrollTimeout.current);
    clickScrollTimeout.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  };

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
            Frequently Asked <span className="text-teal-300">Questions</span>
          </h1>
          <p className="text-primary-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Everything you need to know before your first visit — from safety and sessions to hours
            and payments.
          </p>
        </div>
      </section>

      {/* Categorized accordion — sticky sidebar nav on desktop, sticky
          horizontal scrollspy nav on mobile, so users never have to
          scroll back to the top to switch categories. */}
      <section className="py-20 md:py-28 section-tint">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Mobile / tablet: sticky horizontal category nav */}
          <div className="lg:hidden sticky top-16 md:top-20 z-30 -mx-4 sm:-mx-6 mb-10 bg-[color:var(--color-primary-50)]/95 backdrop-blur-sm border-b border-neutral-200/70">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="flex gap-2 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 sm:px-6 py-3 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {faqCategories.map(({ category }) => {
                const isActive = activeCategory === category;
                return (
                  <a
                    key={category}
                    href={`#${categorySlug(category)}`}
                    role="tab"
                    aria-selected={isActive}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToCategory(category);
                    }}
                    className={`snap-start flex-shrink-0 inline-flex items-center rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                      isActive
                        ? "bg-primary-600 border-primary-600 text-white"
                        : "bg-white border-neutral-200 text-neutral-700 hover:border-primary-200 hover:text-primary-700"
                    }`}
                  >
                    {category}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:items-start">
            {/* Desktop: sticky sidebar nav.
                Sticky must live on the grid item itself (the <aside>) so its
                containing block is the full-height grid row, not the nav's own
                height. top-[90px] clears the sticky site navbar. self-start
                keeps the item at content height inside the grid row, and
                max-h + overflow-y-auto prevents a very tall sidebar from
                pushing past the viewport. */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[90px] lg:self-start lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto">
              <nav aria-label="FAQ categories" className="card p-3">
                <p className="px-4 pt-2 pb-3 text-xs font-semibold tracking-wide uppercase text-neutral-400">
                  FAQ Categories
                </p>
                <ul className="space-y-1">
                  {faqCategories.map(({ category, description }) => {
                    const isActive = activeCategory === category;
                    const Icon = categoryIcons[category];
                    return (
                      <li key={category}>
                        <a
                          href={`#${categorySlug(category)}`}
                          aria-current={isActive ? "true" : undefined}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToCategory(category);
                          }}
                          className={`group relative flex items-start gap-3 rounded-xl pl-4 pr-3 py-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                            isActive ? "bg-primary-50" : "hover:bg-neutral-50"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 top-2 bottom-2 w-1 rounded-full bg-primary-600 transition-opacity duration-300 ${
                              isActive ? "opacity-100" : "opacity-0"
                            }`}
                          />
                          <span
                            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                              isActive
                                ? "bg-primary-600 text-white"
                                : "bg-primary-50 text-primary-600 group-hover:bg-primary-100"
                            }`}
                          >
                            {Icon ? <Icon size={18} /> : null}
                          </span>
                          <span className="min-w-0 pt-0.5">
                            <span
                              className={`block font-heading font-semibold text-sm leading-snug ${
                                isActive ? "text-primary-700" : "text-neutral-800"
                              }`}
                            >
                              {category}
                            </span>
                            <span className="block text-xs text-neutral-500 mt-0.5 leading-snug">
                              {description}
                            </span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* FAQ content */}
            <div className="lg:col-span-8 xl:col-span-9">
              {faqCategories.map(({ category, faqs }) => (
                <div
                  key={category}
                  ref={(el) => {
                    sectionRefs.current[category] = el;
                  }}
                  data-category={category}
                  id={categorySlug(category)}
                  className="mb-16 last:mb-0 scroll-mt-32 lg:scroll-mt-28"
                >
                  <h2 className="font-heading font-bold text-neutral-900 text-xl mb-5">
                    {category}
                  </h2>
                  <div className="space-y-3">
                    {faqs.map(({ q, a }, i) => {
                      const key = `${category}-${i}`;
                      const isOpen = openKey === key;
                      return (
                        <div key={key} className="card overflow-hidden">
                          <button
                            onClick={() => setOpenKey(isOpen ? null : key)}
                            className="w-full flex items-start gap-4 px-6 py-5 text-left"
                          >
                            <span className="flex-1 font-heading font-semibold text-neutral-900 text-base leading-snug">
                              {q}
                            </span>
                            <ChevronDown
                              size={20}
                              className={`text-primary-500 flex-shrink-0 mt-0.5 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <div
                            className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}
                          >
                            <div className="px-6 pb-5 text-neutral-600 text-sm leading-relaxed border-t border-neutral-100 pt-4">
                              {a}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
              <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed text-center mt-4">
                Individual results vary. Treatment duration and outcomes depend on the
                patient&apos;s condition, diagnosis, and response to care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 section-glow">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="section-heading mb-4">Still Have Questions?</h2>
          <p className="section-subheading mb-8">
            Our team is happy to talk through your specific concern before you book — just give us a
            call.
          </p>
          <a href={`tel:${PHONE}`} className="btn-primary">
            <Phone size={18} />
            Call Us — {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/patient-resources/faq")({
  head: () =>
    createSeoHead({
      title: "Frequently Asked Questions | Precision Chiropractic & Spine Clinic",
      description:
        "Answers to common questions about chiropractic care, treatment safety, appointment logistics, and what to expect at Precision Chiropractic & Spine Clinic, Ahmedabad.",
      canonical: "/patient-resources/faq",
      keywords: "chiropractic FAQ, is chiropractic safe, chiropractic sessions Ahmedabad",
      jsonLd: faqJsonLd,
    }),
  component: FAQPageRoute,
});
