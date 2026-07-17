import { Bone, Flame, Dumbbell, Hand, ClipboardCheck, type LucideIcon } from "lucide-react";

export interface ServiceCategoryGroup {
  title: string;
  items: string[];
}

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface CoreService {
  slug: string;
  title: string;
  short: string;
  hero: string;
  what: string;
  benefits: string[];
  whoCanBenefit: string[];
  howItWorks: { title: string; description: string }[];
  categories: ServiceCategoryGroup[];
  categoriesLabel?: string; // "Conditions We Treat" | "Techniques We Use" | "Assessments We Perform"
  faqs: ServiceFAQ[];
  icon: LucideIcon;
  seoTitle: string;
  seoDescription: string;
}

export const coreServices: CoreService[] = [
  {
    slug: "chiropractic-care",
    title: "Chiropractic Care",
    short:
      "Hands-on spinal care to relieve pain, restore alignment, and improve everyday movement.",
    hero: "Precise, evidence-based chiropractic adjustments and spinal care for lasting relief from back, neck, and nerve-related pain in Ahmedabad.",
    what: "Chiropractic care is a drug-free, non-surgical approach that uses precise manual adjustments and mobilizations to restore spinal alignment, relieve nerve compression, and improve joint function. At Precision Chiropractic & Spine Clinic in South Bopal, Ahmedabad, every treatment plan is customized around your history, examination findings, and recovery goals.",
    whoCanBenefit: [
      "Adults with acute or long-standing back or neck pain",
      "Desk professionals with posture-related discomfort",
      "Patients with slipped disc, sciatica, or radiating leg pain",
      "People with recurring headaches, migraines, or jaw tension",
      "Anyone advised surgery for a spinal condition seeking a second opinion",
    ],
    benefits: [
      "Relief from muscle tension and joint stiffness",
      "Reduced dependency on painkillers",
      "Improved posture, mobility, and range of motion",
      "Support for slipped disc, sciatica, and nerve compression",
      "Long-term prevention of recurring back and neck pain",
    ],
    howItWorks: [
      {
        title: "Detailed Consultation",
        description:
          "We understand your symptoms, medical history, lifestyle, and goals before touching your spine.",
      },
      {
        title: "Clinical Spinal Examination",
        description:
          "Postural, orthopedic, and neurological tests pinpoint the exact source of your pain.",
      },
      {
        title: "Precision Adjustments",
        description:
          "Gentle, targeted manual techniques restore alignment, mobility, and nerve function.",
      },
      {
        title: "Follow-up & Prevention",
        description:
          "Progress reviews, corrective exercises, and posture guidance to keep pain from returning.",
      },
    ],
    categoriesLabel: "Conditions We Treat with Chiropractic Care",
    categories: [
      {
        title: "Spine Conditions",
        items: [
          "Back Pain",
          "Lower Back Pain",
          "Upper Back Pain",
          "Mid Back Pain",
          "Chronic Back Pain",
          "Acute Back Pain",
          "Slipped Disc (Herniated Disc)",
          "L4-L5 & L5-S1 Slip Disc",
          "Bulging Disc",
          "Lumbar Spinal Stenosis",
          "Cervical Spondylosis",
          "Cervical Spondylitis (C5-C6 & C6-C7)",
          "Lumbar Spondylosis",
          "Degenerative Disc Disease",
          "Facet Joint Syndrome",
          "Sacroiliac (SI) Joint Dysfunction",
          "Spinal Arthritis",
          "Spinal Instability",
        ],
      },
      {
        title: "Nerve Conditions",
        items: [
          "Sciatica",
          "Pinched Nerve",
          "Cervical Radiculopathy",
          "Lumbar Radiculopathy",
          "Nerve Compression",
          "Numbness & Tingling",
          "Burning Leg Pain",
        ],
      },
      {
        title: "Head & Jaw Conditions",
        items: [
          "Cervicogenic Headaches",
          "Tension Headaches",
          "Migraine (Supportive Management)",
          "TMJ Disorder (Jaw Pain)",
        ],
      },
      {
        title: "Posture & Wellness",
        items: ["Scoliosis", "Relaxation & Stress Management"],
      },
    ],
    faqs: [
      {
        q: "Is chiropractic treatment safe?",
        a: "Yes. When performed by a qualified chiropractor after a proper examination, chiropractic adjustments are safe, non-invasive, and drug-free. We follow evidence-based protocols and screen for any conditions where adjustment isn't appropriate.",
      },
      {
        q: "How many sessions will I need?",
        a: "It depends on your condition, severity, and how long you've had it. Some patients notice meaningful relief within 3–6 sessions, while others need longer. Individual results vary, and your treatment plan — including an honest estimate of timeline — is discussed transparently after the initial assessment.",
      },
      {
        q: "Can chiropractic care help slipped disc without surgery?",
        a: "In many cases, yes. Non-surgical chiropractic and spinal care can reduce disc-related pain, nerve compression, and inflammation, helping patients avoid surgery. We refer to surgical opinion only when clinically necessary.",
      },
      {
        q: "Do adjustments hurt?",
        a: "No. Adjustments should not be painful. You may feel a mild release or a popping sound, followed by immediate relief in the treated area.",
      },
    ],
    icon: Bone,
    seoTitle: "Chiropractic Care in Ahmedabad | Precision Chiropractic & Spine Clinic",
    seoDescription:
      "Evidence-based chiropractic care in South Bopal, Ahmedabad for back pain, neck pain, slipped disc, sciatica, and posture correction. Book a consultation today.",
  },
  {
    slug: "pain-management",
    title: "Pain Management",
    short:
      "Non-surgical, drug-minimizing pain management for chronic and acute musculoskeletal conditions.",
    hero: "Personalized pain management combining chiropractic, manual therapy, and rehabilitation to treat the root cause — not just the symptoms.",
    what: "Our pain management approach focuses on identifying and treating the underlying cause of pain rather than masking it. We combine hands-on spinal care, targeted manual therapy, corrective movement, and lifestyle guidance to deliver sustainable relief for chronic and acute musculoskeletal conditions.",
    whoCanBenefit: [
      "Anyone with persistent or recurring musculoskeletal pain",
      "Patients tired of relying on painkillers",
      "Working professionals with stress- and posture-driven pain",
      "Athletes with recurring joint or spinal issues",
      "Post-injury patients whose pain hasn't fully resolved",
    ],
    benefits: [
      "Sustainable, non-surgical pain relief",
      "Reduced dependence on medication",
      "Faster return to work, sport, and daily life",
      "Improved sleep, mood, and stress tolerance",
      "Personalized plan built around your lifestyle",
    ],
    howItWorks: [
      {
        title: "Root-Cause Assessment",
        description:
          "We map your pain patterns, triggers, and functional limitations to identify the true source.",
      },
      {
        title: "Multi-Modal Treatment",
        description:
          "Chiropractic, manual therapy, dry needling, and rehab combined based on your condition.",
      },
      {
        title: "Progressive Loading",
        description:
          "As pain settles, we reintroduce strength, mobility, and endurance work safely.",
      },
      {
        title: "Prevention Plan",
        description:
          "Posture, ergonomics, and stress-management coaching to keep pain from coming back.",
      },
    ],
    categoriesLabel: "Pain Conditions We Manage",
    categories: [
      {
        title: "Spine Pain",
        items: ["Chronic Spinal Disorder", "Acute to Subacute Spinal Disorder"],
      },
      {
        title: "Joint & Musculoskeletal Pain",
        items: ["Joint Disorder"],
      },
      {
        title: "Lifestyle Pain",
        items: ["Occupational Hazard Management", "Stress Management"],
      },
    ],
    faqs: [
      {
        q: "Is this the same as taking painkillers?",
        a: "No. Our approach focuses on treating the cause of pain — spinal misalignment, muscle imbalance, poor posture, or nerve compression — so relief lasts beyond a single dose.",
      },
      {
        q: "Do you treat chronic pain that has lasted for years?",
        a: "Yes. Long-standing chronic pain often responds very well to a structured, multi-modal plan combining chiropractic care, rehabilitation, and lifestyle changes.",
      },
      {
        q: "Will I need injections or surgery?",
        a: "Many patients find lasting relief through non-surgical care alone, though this depends on the individual condition and severity. We refer for injections or surgical opinions when non-surgical options are clinically inappropriate or aren't producing the expected progress.",
      },
    ],
    icon: Flame,
    seoTitle: "Non-Surgical Pain Management in Ahmedabad | Precision Chiropractic",
    seoDescription:
      "Non-surgical pain management in South Bopal, Ahmedabad for chronic and acute back pain, joint pain, and stress-related musculoskeletal disorders.",
  },
  {
    slug: "rehabilitation",
    title: "Rehabilitation",
    short:
      "Structured recovery programs to rebuild strength, restore movement, and prevent re-injury.",
    hero: "Guided, progressive rehabilitation programs to help you move, work, and live pain-free after injury, surgery, or long-standing dysfunction.",
    what: "Rehabilitation restores what pain and injury take away — strength, mobility, balance, and confidence. Our physiotherapists design step-by-step programs that progress with you, combining corrective exercise, functional training, and lifestyle adjustments to deliver lasting results.",
    whoCanBenefit: [
      "Post-injury and post-surgery patients",
      "Patients recovering from spinal or joint conditions",
      "Athletes returning from sports injuries",
      "Adults with weakness, poor endurance, or mobility loss",
      "Anyone advised long-term physiotherapy and lifestyle correction",
    ],
    benefits: [
      "Faster and safer recovery from injury or surgery",
      "Restored strength, flexibility, and stability",
      "Improved gait, balance, and functional independence",
      "Reduced risk of re-injury",
      "Better long-term posture and body mechanics",
    ],
    howItWorks: [
      {
        title: "Functional Baseline",
        description:
          "We measure your strength, mobility, gait, and endurance to set clear recovery targets.",
      },
      {
        title: "Personalized Program",
        description:
          "Corrective and progressive exercises tailored to your condition and stage of recovery.",
      },
      {
        title: "Supervised Progression",
        description: "Hands-on coaching to ensure correct technique and safe load progression.",
      },
      {
        title: "Return to Life & Sport",
        description: "Sport- and job-specific drills to restore full performance with confidence.",
      },
    ],
    categoriesLabel: "Rehabilitation Programs We Offer",
    categories: [
      {
        title: "Functional Recovery",
        items: [
          "Corrective Exercise",
          "Strength Training",
          "Mobility Training",
          "Endurance Exercises",
        ],
      },
      {
        title: "Movement Restoration",
        items: ["Gait Training"],
      },
      {
        title: "Lifestyle Rehabilitation",
        items: ["Weight Management", "Posture Correction", "Ergonomic Advice"],
      },
    ],
    faqs: [
      {
        q: "How long does rehabilitation take?",
        a: "It varies with your condition — from a few weeks for minor injuries to several months for post-surgical or chronic cases. We set clear milestones so progress is visible.",
      },
      {
        q: "Do I need a doctor's referral?",
        a: "No referral is required. You can book directly with our team; we'll coordinate with your treating doctor when relevant.",
      },
      {
        q: "Will I have to exercise at home?",
        a: "Yes, a short daily routine at home is central to recovery. We keep it simple, structured, and realistic for your lifestyle.",
      },
    ],
    icon: Dumbbell,
    seoTitle: "Physiotherapy & Rehabilitation in Ahmedabad | Precision Chiropractic",
    seoDescription:
      "Structured physiotherapy and rehabilitation programs in South Bopal, Ahmedabad — corrective exercise, gait training, posture correction, and ergonomic coaching.",
  },
  {
    slug: "manual-therapy",
    title: "Manual Therapy",
    short:
      "Hands-on soft-tissue and osteopathic techniques to release tension and restore movement.",
    hero: "Advanced manual therapy techniques — from myofascial release to dry needling and osteopathy — to relieve tension, improve mobility, and support recovery.",
    what: "Manual therapy uses precise hands-on techniques to release muscle, fascia, nerve, and joint restrictions that cause pain and limit movement. Our therapists are trained in a full spectrum of soft-tissue, osteopathic, and adjunct techniques, chosen based on what your body actually needs.",
    whoCanBenefit: [
      "Patients with muscle tightness, knots, or chronic tension",
      "Desk workers with fascia and postural restrictions",
      "Athletes needing recovery and mobility work",
      "Patients with joint stiffness after injury or immobilization",
      "Anyone seeking non-invasive pain and tension relief",
    ],
    benefits: [
      "Release of tight muscles and fascia",
      "Improved joint mobility and range of motion",
      "Better circulation and faster tissue recovery",
      "Reduced nerve tension and radiating pain",
      "Deep relaxation and stress relief",
    ],
    howItWorks: [
      {
        title: "Palpation & Movement Screen",
        description: "We locate the tissues, joints, and movement patterns that need attention.",
      },
      {
        title: "Technique Selection",
        description:
          "We choose the right combination of soft-tissue, joint, and osteopathic techniques.",
      },
      {
        title: "Hands-On Treatment",
        description: "Targeted, comfortable manual work to release restrictions and restore flow.",
      },
      {
        title: "Reinforcement",
        description:
          "Simple stretches, breathing, and mobility drills to maintain the results between sessions.",
      },
    ],
    categoriesLabel: "Manual Therapy Techniques We Use",
    categories: [
      {
        title: "Soft Tissue Techniques",
        items: [
          "Adhesion Release Method",
          "Myofascial Release",
          "Osteopathic Muscle Release",
          "Neural Tissue Release",
        ],
      },
      {
        title: "Advanced Therapy",
        items: ["Dry Needling", "Cupping", "IASTM"],
      },
      {
        title: "Osteopathic Techniques",
        items: ["Cranial Osteopathy", "Visceral Osteopathy", "Lymphatic Drainage"],
      },
      {
        title: "Joint Mobility",
        items: ["Mobilization", "Stretching"],
      },
    ],
    faqs: [
      {
        q: "Is dry needling the same as acupuncture?",
        a: "No. Dry needling targets specific muscular trigger points to release chronic tension, based on Western anatomy — it's not part of traditional Chinese medicine.",
      },
      {
        q: "Does cupping leave marks?",
        a: "Temporary circular discoloration is common and typically fades within a few days. It's a sign of improved local circulation, not injury.",
      },
      {
        q: "Are these techniques painful?",
        a: "Manual therapy should feel like firm, purposeful pressure — never sharp pain. We always work within your comfort limit.",
      },
    ],
    icon: Hand,
    seoTitle: "Manual Therapy in Ahmedabad | Dry Needling, Cupping, Osteopathy",
    seoDescription:
      "Advanced manual therapy in South Bopal, Ahmedabad — myofascial release, dry needling, cupping, IASTM, visceral and cranial osteopathy, and joint mobilization.",
  },
  {
    slug: "assessment",
    title: "Assessment",
    short:
      "Detailed clinical assessment to uncover the true cause of your pain and guide the right treatment.",
    hero: "A thorough, structured assessment — spinal, postural, functional, osteopathic, and neurological — so your treatment plan is precise, personal, and effective.",
    what: "The right treatment starts with the right diagnosis. Our clinical assessment combines chiropractic, osteopathic, and neurological examination protocols to identify the actual driver of your symptoms — not just the site of pain. Every finding is explained to you before treatment begins.",
    whoCanBenefit: [
      "First-time patients seeking clarity about their condition",
      "Patients with vague, shifting, or unexplained pain",
      "Anyone whose earlier treatment didn't deliver lasting relief",
      "Patients advised surgery who want a second opinion",
      "Athletes and desk professionals wanting a preventive check-up",
    ],
    benefits: [
      "Clear diagnosis of the root cause of your symptoms",
      "Personalized, evidence-based treatment plan",
      "Objective baseline to track your progress",
      "Confidence that nothing important is being missed",
      "Referral coordination when advanced imaging is needed",
    ],
    howItWorks: [
      {
        title: "History & Interview",
        description:
          "We understand your symptoms, medical background, lifestyle, and goals in depth.",
      },
      {
        title: "Structured Examination",
        description:
          "Spinal, postural, functional, osteopathic, and neurological tests — as needed for your case.",
      },
      {
        title: "Findings Explained",
        description:
          "We walk you through what we found, in plain language, using visuals where helpful.",
      },
      {
        title: "Treatment Plan",
        description:
          "A clear, staged plan with expected outcomes, session count, and home guidance.",
      },
    ],
    categoriesLabel: "Assessments We Perform",
    categories: [
      {
        title: "Spine Assessment",
        items: ["Physical Chiropractic Spinal Examination"],
      },
      {
        title: "Posture & Movement",
        items: ["Posture and Muscle Examination"],
      },
      {
        title: "Functional Assessment",
        items: ["Gait Examination"],
      },
      {
        title: "Osteopathic Assessment",
        items: ["Osteopathic Examination for Spine, Muscle and Visceral Tissue"],
      },
      {
        title: "Neurological Assessment",
        items: ["Neural Examination"],
      },
    ],
    faqs: [
      {
        q: "How long does the initial assessment take?",
        a: "Plan for about 45–60 minutes. This lets us gather history, complete the necessary examinations, and explain findings without rushing.",
      },
      {
        q: "Do I need to bring past reports or MRIs?",
        a: "Yes, please bring any recent X-rays, MRIs, blood work, or previous physiotherapy notes. They add context but are never a substitute for a hands-on exam.",
      },
      {
        q: "Will I receive treatment on the same day?",
        a: "In most cases, yes — after assessment we discuss your plan and often begin gentle treatment during the same visit.",
      },
    ],
    icon: ClipboardCheck,
    seoTitle: "Chiropractic & Spinal Assessment in Ahmedabad | Precision Chiropractic",
    seoDescription:
      "Comprehensive chiropractic, postural, gait, osteopathic, and neurological assessment in South Bopal, Ahmedabad. Get an accurate diagnosis and a personalized plan.",
  },
];

export const getCoreService = (slug: string) => coreServices.find((s) => s.slug === slug);
