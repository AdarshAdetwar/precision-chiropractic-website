import {
  Bone,
  Brain,
  Activity,
  Zap,
  HeartPulse,
  Wind,
  Leaf,
  Dumbbell,
  type LucideIcon,
} from "lucide-react";

export interface ConditionItem {
  /** The clinical / searchable name */
  name: string;
  /** How a patient would actually describe it — leads the card */
  patientPhrase: string;
  description: string;
  /** A short, honest recovery expectation */
  outlook: string;
  icon: LucideIcon;
}

export interface ConditionCategory {
  title: string;
  emoji: string;
  description: string;
  icon: LucideIcon;
  initial: ConditionItem[];
  more?: ConditionItem[];
}

export const chiropracticCategories: ConditionCategory[] = [
  {
    title: "Spine Conditions",
    emoji: "🦴",
    description: "Structural spinal issues affecting posture, movement, and daily comfort.",
    icon: Bone,
    initial: [
      {
        name: "Low Back Pain",
        patientPhrase: "My lower back won\u2019t stop aching",
        description: "Chronic or acute lumbar pain limiting mobility, work, and rest.",
        outlook: "Some patients notice relief within 3\u20136 sessions; timelines vary.*",
        icon: Bone,
      },
      {
        name: "Neck Pain",
        patientPhrase: "My neck feels stiff and sore",
        description: "Cervical stiffness, aches, and tension from posture or injury.",
        outlook: "Stiffness may ease within 2\u20134 weeks, depending on severity.*",
        icon: Bone,
      },
      {
        name: "L4-L5 & L5-S1 Slip Disc / Disc Bulge / Herniation",
        patientPhrase: "I have shooting pain from a slipped disc",
        description:
          "Non-surgical care for herniated lumbar discs causing pain and nerve compression.",
        outlook:
          "Some patients notice improvement within 6\u20138 weeks of care; recovery varies by case.*",
        icon: Bone,
      },
      {
        name: "Lumbar Stenosis",
        patientPhrase: "My legs feel weak or numb when I walk",
        description: "Relief for narrowing of the lower spinal canal and nerve irritation.",
        outlook: "Symptoms may ease gradually over 6\u201310 sessions; response varies.*",
        icon: Bone,
      },
    ],
    more: [
      {
        name: "Cervical Spondylitis",
        patientPhrase: "My neck aches and feels \u201cworn out\u201d",
        description: "Degenerative changes in the cervical spine causing pain and stiffness.",
        outlook: "Improvement is often gradual; some patients notice change within a month.*",
        icon: Bone,
      },
    ],
  },
  {
    title: "Nerve Conditions",
    emoji: "\ud83e\udde0",
    description: "Nerve-related pain, tingling, and radiating symptoms across the body.",
    icon: Brain,
    initial: [
      {
        name: "Sciatica",
        patientPhrase: "Pain shoots down my leg",
        description: "Radiating leg pain from sciatic nerve compression and lumbar issues.",
        outlook: "Nerve pain may ease over 4\u20138 sessions; response to care varies.*",
        icon: Zap,
      },
      {
        name: "Neuropathic Pain",
        patientPhrase: "I get burning or tingling pain",
        description: "Chronic nerve pain, burning sensations, and hypersensitivity relief.",
        outlook: "Improvement tends to be gradual and can take several weeks or longer.*",
        icon: Zap,
      },
    ],
  },
  {
    title: "Joint Conditions",
    emoji: "\ud83d\udcaa",
    description: "Restoring mobility and reducing pain across major joints.",
    icon: Activity,
    initial: [
      {
        name: "Frozen Shoulder",
        patientPhrase: "My shoulder won\u2019t move freely",
        description: "Restoring shoulder mobility and reducing stiffness from adhesive capsulitis.",
        outlook:
          "Mobility gains may become noticeable within 4\u20136 weeks, depending on severity.*",
        icon: Activity,
      },
      {
        name: "Knee Pain",
        patientPhrase: "My knee hurts when I move",
        description: "Care for chronic knee discomfort, alignment, and movement dysfunction.",
        outlook: "Some patients see improved function within 4\u20136 weeks; results vary.*",
        icon: Activity,
      },
    ],
  },
  {
    title: "Head Conditions",
    emoji: "\ud83e\udde0",
    description: "Chronic headaches and migraines linked to cervical and postural issues.",
    icon: Brain,
    initial: [
      {
        name: "Headache",
        patientPhrase: "I get frequent headaches",
        description: "Relief from tension and cervicogenic headaches through spinal care.",
        outlook: "Some patients report fewer, milder headaches within a month.*",
        icon: Brain,
      },
      {
        name: "Migraine",
        patientPhrase: "My migraines are affecting my daily life",
        description: "Reducing frequency and intensity of migraines with targeted therapy.",
        outlook: "Some patients notice fewer episodes within 6\u20138 weeks; response varies.*",
        icon: Brain,
      },
    ],
  },
];

export const osteopathyCategories: ConditionCategory[] = [
  {
    title: "Cranial Care",
    emoji: "\ud83e\udde0",
    description:
      "Gentle, hands-on cranial techniques used to support relaxation and general wellbeing.",
    icon: Brain,
    initial: [
      {
        name: "Cranial Osteopathy",
        patientPhrase: "I feel tense and can\u2019t switch off",
        description: "Subtle hands-on care releasing tension patterns in the head and body.",
        outlook: "Some patients report feeling calmer after a few sessions.*",
        icon: Brain,
      },
    ],
  },
  {
    title: "Visceral Care",
    emoji: "\ud83e\udec0",
    description:
      "Gentle, hands-on techniques sometimes used alongside a patient\u2019s medical care for general abdominal comfort.",
    icon: HeartPulse,
    initial: [
      {
        name: "Visceral Osteopathy",
        patientPhrase: "My digestion feels \u201coff\u201d and I\u2019m not sure why",
        description:
          "A gentle, hands-on technique focused on soft-tissue mobility in the abdominal region.",
        outlook: "Gradual, gentle changes are sometimes noticed over several sessions.*",
        icon: HeartPulse,
      },
      {
        name: "Navel Adjustment Release",
        patientPhrase: "I feel a strange pulling near my belly button",
        description: "A gentle, hands-on technique focused on the abdominal area.",
        outlook: "Some patients notice a sense of relief within a session or two.*",
        icon: HeartPulse,
      },
    ],
    more: [
      {
        name: "Constipation",
        patientPhrase: "My digestion feels sluggish",
        description:
          "Gentle abdominal and postural techniques sometimes used alongside a patient\u2019s medical care for digestive comfort.",
        outlook: "Some patients notice improved regularity within a few weeks.*",
        icon: Wind,
      },
      {
        name: "Acidity",
        patientPhrase: "I get acid reflux often",
        description:
          "Postural and abdominal techniques sometimes used alongside a patient\u2019s medical care for reflux-related discomfort.",
        outlook: "Some patients notice symptoms easing within a few weeks of care.*",
        icon: Wind,
      },
    ],
  },
  {
    title: "Wellness",
    emoji: "\ud83e\uddd8",
    description: "Whole-body care for stress, energy, and long-term wellbeing.",
    icon: Leaf,
    initial: [
      {
        name: "Stress Management",
        patientPhrase: "I feel wound up and can\u2019t relax",
        description: "Relaxation-focused techniques to help ease physical tension.",
        outlook: "Some patients feel calmer after the first few visits.*",
        icon: Leaf,
      },
      {
        name: "Weight Management",
        patientPhrase: "I want to move better and feel lighter",
        description:
          "Movement-based support for healthy habits, mobility, and overall activity levels.",
        outlook:
          "Gradual, sustainable progress is often seen over 2\u20133 months, alongside lifestyle changes.*",
        icon: Leaf,
      },
    ],
  },
  {
    title: "Musculoskeletal Care",
    emoji: "\ud83d\udcaa",
    description: "Restoring muscle balance, joint mobility, and circulation.",
    icon: Dumbbell,
    initial: [
      {
        name: "Muscle Tightness",
        patientPhrase: "My muscles feel constantly tight",
        description: "Releasing chronic muscle tension and restoring flexibility.",
        outlook: "Tension may ease within a few sessions; this varies by individual.*",
        icon: Dumbbell,
      },
      {
        name: "Arthritis",
        patientPhrase: "My joints feel stiff, especially in the morning",
        description: "Gentle care to manage stiffness, pain, and joint degeneration.",
        outlook: "Comfort and mobility can improve gradually with consistent care.*",
        icon: Dumbbell,
      },
      {
        name: "Lymphatic Drainage",
        patientPhrase: "I notice swelling that won\u2019t go down",
        description: "A gentle technique intended to support circulation and ease swelling.",
        outlook: "Some patients notice reduced swelling within a few sessions.*",
        icon: Dumbbell,
      },
    ],
  },
];
