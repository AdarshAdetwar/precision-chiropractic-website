import { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";

export interface TreatmentGroup {
  title: string;
  emoji: string;
  tag: string;
  description: string;
  initial: string[];
  extra?: string[];
}

export type TreatmentVariant = "grid" | "tabs" | "steps" | "accordion" | "bento";

export interface TreatmentSectionsProps {
  parentSlug: string;
  sectionTag?: string;
  heading: string;
  subheading?: string;
  groups: TreatmentGroup[];
  /** Optional map of display-name -> slug override (reserved for future deep-linking) */
  slugOverrides?: Record<string, string>;
  /** Controls the visual presentation — each core service uses a different one so pages don't feel identical */
  variant?: TreatmentVariant;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* ---------------------------------- GRID ---------------------------------- */
/* Original layout — stacked groups, each a card grid. Used by Chiropractic Care. */

function TreatmentCard({ name }: { name: string }) {
  return (
    <div className="group relative flex items-center gap-3 bg-white rounded-2xl p-5 shadow-card border border-primary-100/60 hover:border-primary-200 hover:-translate-y-0.5 hover:shadow-card-hover transition-all">
      <span className="mt-1.5 w-2 h-2 rounded-full bg-teal-500 flex-shrink-0 group-hover:bg-primary-600 transition-colors" />
      <span className="font-heading font-semibold text-neutral-900 text-[15px] leading-snug group-hover:text-primary-700 transition-colors">
        {name}
      </span>
    </div>
  );
}

function GridVariant({ groups }: { groups: TreatmentGroup[] }) {
  return (
    <div className="space-y-16 md:space-y-20">
      {groups.map((group) => {
        const all = [...group.initial, ...(group.extra ?? [])];
        const headingId = `treatments-${slugify(group.title)}`;
        return (
          <section key={group.title} aria-labelledby={headingId}>
            <div className="flex items-start gap-4 mb-6">
              <div
                aria-hidden
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white text-2xl flex items-center justify-center flex-shrink-0 shadow-md"
              >
                {group.emoji}
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-primary-600">
                  {group.tag}
                </span>
                <h2
                  id={headingId}
                  className="font-heading font-bold text-2xl md:text-[26px] text-neutral-900 leading-tight"
                >
                  {group.title}
                </h2>
                <p className="text-neutral-500 text-sm md:text-base mt-1">{group.description}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {all.map((name) => (
                <TreatmentCard key={name} name={name} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ---------------------------------- TABS ---------------------------------- */
/* Pill tab-switcher, one focused panel at a time. Used by Pain Management. */

function TabsVariant({ groups }: { groups: TreatmentGroup[] }) {
  const [active, setActive] = useState(0);
  const group = groups[active];
  const all = [...group.initial, ...(group.extra ?? [])];

  return (
    <div>
      <div className="flex flex-wrap gap-2.5 mb-10" role="tablist">
        {groups.map((g, i) => (
          <button
            key={g.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-heading font-semibold transition-all duration-200 ${
              i === active
                ? "bg-primary-600 text-white shadow-card-hover"
                : "bg-white text-neutral-600 border border-neutral-200 hover:border-primary-300"
            }`}
          >
            <span aria-hidden>{g.emoji}</span>
            {g.title}
          </button>
        ))}
      </div>

      <div className="card p-7 md:p-10" role="tabpanel">
        <span className="text-xs font-bold tracking-widest uppercase text-primary-600">
          {group.tag}
        </span>
        <h2 className="font-heading font-bold text-2xl md:text-[26px] text-neutral-900 leading-tight mt-1 mb-2">
          {group.title}
        </h2>
        <p className="text-neutral-500 text-sm md:text-base mb-7 max-w-2xl">{group.description}</p>
        <div className="flex flex-wrap gap-2.5">
          {all.map((name, i) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 font-medium text-sm rounded-full px-4 py-2"
            >
              <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- STEPS ---------------------------------- */
/* Connected vertical progression track. Used by Rehabilitation. */

function StepsVariant({ groups }: { groups: TreatmentGroup[] }) {
  return (
    <div className="relative">
      <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-primary-200" />
      <div className="space-y-12">
        {groups.map((group, i) => {
          const all = [...group.initial, ...(group.extra ?? [])];
          return (
            <div key={group.title} className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center font-heading font-bold shadow-card ring-4 ring-white">
                {i + 1}
              </div>
              <span className="text-xs font-bold tracking-widest uppercase text-primary-600">
                {group.tag}
              </span>
              <h2 className="font-heading font-bold text-2xl md:text-[26px] text-neutral-900 leading-tight mt-1 mb-2">
                {group.title}
              </h2>
              <p className="text-neutral-500 text-sm md:text-base mb-5 max-w-2xl">
                {group.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {all.map((name) => (
                  <div
                    key={name}
                    className="flex items-center gap-2.5 text-neutral-700 text-[15px]"
                  >
                    <CheckCircle2 size={16} className="text-teal-600 flex-shrink-0" />
                    {name}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------- ACCORDION -------------------------------- */
/* Clipboard-style expandable checklist. Used by Assessment. */

function AccordionVariant({ groups }: { groups: TreatmentGroup[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3 max-w-3xl">
      {groups.map((group, i) => {
        const all = [...group.initial, ...(group.extra ?? [])];
        const isOpen = open === i;
        return (
          <div key={group.title} className="card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center gap-4 px-6 py-5 text-left"
            >
              <span
                aria-hidden
                className="w-10 h-10 rounded-xl bg-primary-50 text-lg flex items-center justify-center flex-shrink-0"
              >
                {group.emoji}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-xs font-bold tracking-widest uppercase text-primary-600">
                  {group.tag}
                </span>
                <span className="block font-heading font-bold text-neutral-900 text-lg leading-snug">
                  {group.title}
                </span>
              </span>
              <ChevronDown
                size={20}
                className={`text-primary-500 flex-shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-[600px]" : "max-h-0"
              }`}
            >
              <div className="px-6 pb-6 border-t border-neutral-100 pt-4">
                <p className="text-neutral-500 text-sm leading-relaxed mb-4">{group.description}</p>
                <ol className="space-y-2">
                  {all.map((name, idx) => (
                    <li key={name} className="flex items-center gap-3 text-neutral-800 text-sm">
                      <span className="w-5 h-5 rounded-full border border-primary-300 text-primary-700 text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      {name}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------- BENTO ---------------------------------- */
/* Asymmetric tactile tile grid. Used by Manual Therapy. */

function BentoVariant({ groups }: { groups: TreatmentGroup[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {groups.map((group, i) => {
        const all = [...group.initial, ...(group.extra ?? [])];
        const big = i === 0;
        return (
          <div
            key={group.title}
            className={`rounded-3xl p-7 md:p-8 ${big ? "lg:col-span-2" : ""} ${
              i % 2 === 0
                ? "bg-gradient-to-br from-primary-700 to-primary-900 text-white"
                : "bg-white border border-neutral-100 shadow-card text-neutral-900"
            }`}
          >
            <div
              aria-hidden
              className={`w-11 h-11 rounded-xl text-xl flex items-center justify-center mb-4 ${
                i % 2 === 0 ? "bg-white/15" : "bg-primary-50"
              }`}
            >
              {group.emoji}
            </div>
            <span
              className={`text-xs font-bold tracking-widest uppercase ${
                i % 2 === 0 ? "text-teal-300" : "text-primary-600"
              }`}
            >
              {group.tag}
            </span>
            <h2 className="font-heading font-bold text-xl md:text-2xl leading-tight mt-1 mb-2">
              {group.title}
            </h2>
            <p
              className={`text-sm leading-relaxed mb-5 ${
                i % 2 === 0 ? "text-primary-100" : "text-neutral-500"
              }`}
            >
              {group.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {all.map((name) => (
                <span
                  key={name}
                  className={`text-xs font-medium rounded-full px-3 py-1.5 ${
                    i % 2 === 0
                      ? "bg-white/10 text-white border border-white/15"
                      : "bg-primary-50 text-primary-700 border border-primary-100"
                  }`}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------- WRAPPER --------------------------------- */

export default function TreatmentSections({
  sectionTag,
  heading,
  subheading,
  groups,
  variant = "grid",
}: TreatmentSectionsProps) {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-white via-[#F6FAFF] to-white overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-96 h-96 bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-14">
          {sectionTag && <span className="section-tag">{sectionTag}</span>}
          <h2 className="section-heading mb-4">{heading}</h2>
          {subheading && <p className="section-subheading">{subheading}</p>}
        </div>

        {variant === "tabs" && <TabsVariant groups={groups} />}
        {variant === "steps" && <StepsVariant groups={groups} />}
        {variant === "accordion" && <AccordionVariant groups={groups} />}
        {variant === "bento" && <BentoVariant groups={groups} />}
        {variant === "grid" && <GridVariant groups={groups} />}
      </div>
    </section>
  );
}
