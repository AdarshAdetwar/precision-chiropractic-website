interface TreatmentGroup {
  title: string;
  emoji: string;
  tag: string;
  description: string;
  initial: string[];
  extra: string[];
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const groups: TreatmentGroup[] = [
  {
    title: "Spine Care",
    emoji: "🦴",
    tag: "Spine",
    description: "Targeted care for back, neck, and disc-related conditions.",
    initial: [
      "Back Pain",
      "Lower Back Pain",
      "Neck Pain",
      "Slipped Disc (Herniated Disc)",
      "Cervical Spondylosis",
    ],
    extra: [
      "Upper Back Pain",
      "Mid Back Pain",
      "Chronic Back Pain",
      "Acute Back Pain",
      "Bulging Disc",
      "L4-L5 & L5-S1 Slip Disc",
      "Lumbar Spinal Stenosis",
      "Lumbar Spondylosis",
      "Degenerative Disc Disease",
      "Facet Joint Syndrome",
      "Sacroiliac (SI) Joint Dysfunction",
      "Spinal Arthritis",
      "Spinal Instability",
    ],
  },
  {
    title: "Nerve Care",
    emoji: "🧠",
    tag: "Nerve",
    description: "Relief from nerve compression, radiating pain, and numbness.",
    initial: ["Sciatica", "Pinched Nerve", "Cervical Radiculopathy", "Numbness & Tingling"],
    extra: ["Lumbar Radiculopathy", "Nerve Compression", "Burning Leg Pain"],
  },
  {
    title: "Head & Jaw Care",
    emoji: "💆",
    tag: "Head & Jaw",
    description: "Root-cause care for headaches, migraines, and jaw dysfunction.",
    initial: ["Cervicogenic Headaches", "Tension Headaches", "TMJ Disorder"],
    extra: ["Migraine (Supportive Management)"],
  },
  {
    title: "Posture & Wellness",
    emoji: "🧍",
    tag: "Wellness",
    description: "Postural correction and stress-relieving spinal care.",
    initial: ["Scoliosis", "Relaxation & Stress Management"],
    extra: [],
  },
];

function TreatmentCard({ name }: { name: string }) {
  return (
    <div className="group relative flex items-center gap-3 bg-white rounded-2xl p-5 shadow-card border border-primary-100/60 hover:border-primary-200 hover:-translate-y-0.5 hover:shadow-card-hover transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
      <span className="mt-1.5 w-2 h-2 rounded-full bg-teal-500 flex-shrink-0 group-hover:bg-primary-600 transition-colors" />
      <span className="font-heading font-semibold text-neutral-900 text-[15px] leading-snug group-hover:text-primary-700 transition-colors">
        {name}
      </span>
    </div>
  );
}

function GroupSection({ group }: { group: TreatmentGroup }) {
  const all = [...group.initial, ...group.extra];
  const headingId = `treatments-${slugify(group.title)}`;

  return (
    <section aria-labelledby={headingId}>
      <div className="flex items-start gap-4 mb-6">
        <div
          aria-hidden
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white text-2xl flex items-center justify-center flex-shrink-0 shadow-md"
        >
          {group.emoji}
        </div>
        <div>
          <div className="inline-flex items-center gap-2 mb-1">
            <span className="text-xs font-bold tracking-widest uppercase text-primary-600">
              {group.tag}
            </span>
          </div>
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
          <div key={name}>
            <TreatmentCard name={name} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ChiropracticTreatments() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-white via-[#F6FAFF] to-white overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-96 h-96 bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-14">
          <span className="section-tag">Our Chiropractic Treatments</span>
          <h2 className="section-heading mb-4">Comprehensive care, organized around your needs</h2>
          <p className="section-subheading">
            Explore the full range of chiropractic treatments we offer, grouped by focus area. Tap
            any treatment to learn more about our approach.
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {groups.map((g) => (
            <GroupSection key={g.title} group={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
