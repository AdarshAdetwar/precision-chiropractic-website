import {
  Bone,
  Hand,
  PersonStanding,
  Ruler,
  Flame,
  Activity,
  Waves,
  Layers,
  Move,
  Footprints,
  Brain,
  Dumbbell,
  Stethoscope,
  TrendingUp,
  Syringe,
  CircleDot,
  HandMetal,
  ClipboardCheck,
  Sparkles,
  Award,
  type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
  name: string;
  description: string;
  slug: string;
  icon: LucideIcon;
}

export interface ServiceCategory {
  title: string;
  description: string;
  icon: LucideIcon;
  services: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Chiropractic Care",
    description: "Hands-on spinal care to restore alignment, mobility, and everyday function.",
    icon: Bone,
    services: [
      {
        name: "Chiropractic Adjustment",
        description:
          "Precise manual manipulation to restore spinal alignment and relieve nerve pressure.",
        slug: "chiropractic-adjustment",
        icon: Hand,
      },
      {
        name: "Spine Care",
        description: "Comprehensive evaluation and treatment for long-term spinal health.",
        slug: "spine-care",
        icon: Layers,
      },
      {
        name: "Posture Correction",
        description: "Comprehensive postural assessment and customized correction programs.",
        slug: "posture-correction",
        icon: PersonStanding,
      },
      {
        name: "Scoliosis Care",
        description: "Specialized non-surgical management to slow progression and ease discomfort.",
        slug: "scoliosis-care",
        icon: Ruler,
      },
    ],
  },
  {
    title: "Pain Management",
    description: "Targeted, non-surgical treatment for chronic and acute pain conditions.",
    icon: Flame,
    services: [
      {
        name: "Back Pain Treatment",
        description: "Evidence-based care to relieve acute and chronic lower and upper back pain.",
        slug: "back-pain-treatment",
        icon: Activity,
      },
      {
        name: "Neck Pain Treatment",
        description: "Gentle, effective techniques to relieve stiffness and cervical pain.",
        slug: "neck-pain-treatment",
        icon: Activity,
      },
      {
        name: "Sciatica Treatment",
        description: "Targeted therapy to relieve nerve compression and radiating leg pain.",
        slug: "sciatica-treatment",
        icon: Waves,
      },
      {
        name: "Slip Disc Treatment",
        description: "Non-surgical decompression therapy for herniated and bulging discs.",
        slug: "slip-disc-treatment",
        icon: Layers,
      },
      {
        name: "Shoulder Pain Treatment",
        description: "Restore mobility and relieve pain from rotator cuff and shoulder injuries.",
        slug: "shoulder-pain-treatment",
        icon: Move,
      },
      {
        name: "Knee Pain Treatment",
        description: "Conservative care to reduce knee pain and improve joint function.",
        slug: "knee-pain-treatment",
        icon: Footprints,
      },
      {
        name: "Joint Pain Treatment",
        description: "Comprehensive treatment for stiffness and pain across major joints.",
        slug: "joint-pain-treatment",
        icon: Bone,
      },
      {
        name: "Headache & Migraine Treatment",
        description: "Address the root cause of tension headaches and chronic migraines.",
        slug: "headache-migraine-treatment",
        icon: Brain,
      },
    ],
  },
  {
    title: "Rehabilitation",
    description: "Structured recovery programs to rebuild strength and restore function.",
    icon: Dumbbell,
    services: [
      {
        name: "Physiotherapy",
        description:
          "Structured rehabilitation programs to restore strength, flexibility, and function.",
        slug: "physiotherapy",
        icon: Stethoscope,
      },
      {
        name: "Sports Injury Rehabilitation",
        description: "Injury recovery and performance optimization for athletes of all levels.",
        slug: "sports-injury-rehabilitation",
        icon: Dumbbell,
      },
      {
        name: "Exercise Rehabilitation",
        description: "Guided corrective exercise plans designed to support long-term recovery.",
        slug: "exercise-rehabilitation",
        icon: TrendingUp,
      },
    ],
  },
  {
    title: "Manual Therapy",
    description: "Hands-on techniques to relieve tension and support soft tissue recovery.",
    icon: Hand,
    services: [
      {
        name: "Dry Needling",
        description:
          "Targeted trigger-point therapy to release chronic muscle tension and pain knots.",
        slug: "dry-needling",
        icon: Syringe,
      },
      {
        name: "Cupping Therapy",
        description: "Traditional suction therapy to improve blood flow and ease muscle tightness.",
        slug: "cupping-therapy",
        icon: CircleDot,
      },
      {
        name: "Soft Tissue Therapy",
        description: "Hands-on manipulation of muscles and fascia to relieve tension and pain.",
        slug: "soft-tissue-therapy",
        icon: HandMetal,
      },
    ],
  },
  {
    title: "Assessments",
    description: "Detailed evaluations to identify risk factors and guide your treatment plan.",
    icon: ClipboardCheck,
    services: [
      {
        name: "Ergonomic Assessment",
        description: "Workstation and lifestyle evaluation to prevent strain-related injuries.",
        slug: "ergonomic-assessment",
        icon: Ruler,
      },
    ],
  },
  {
    title: "Advanced Care",
    description: "Specialized non-surgical techniques for complex spinal conditions.",
    icon: Sparkles,
    services: [
      {
        name: "Advance Non-Surgical Osteopathy",
        description: "Advanced hands-on osteopathic technique for complex musculoskeletal issues.",
        slug: "advance-non-surgical-osteopathy",
        icon: Award,
      },
    ],
  },
];
