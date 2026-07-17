import { CONTACT } from "@/config/site";

export interface AssociateDoctor {
  slug: string;
  name: string;
  title: string;
  specialty: string;
  qualification: string;
  experience: string;
  rating: string;
  intro: string;
  photo: string;
  path: string;
  role: string;
  seoTitle: string;
  seoDescription: string;
  bio: string[];
  focuses: string[];
  credentials: string[];
  approach: string;
  faqs: { q: string; a: string }[];
}

export const associates: AssociateDoctor[] = [
  {
    slug: "dr-shilpesh-parekh",
    name: "Dr. Shilpesh Kamleshbhai Parekh",
    title: "Chiropractor & Physiotherapist",
    specialty: "Chiropractic & Physiotherapy",
    qualification: "Chiropractor & Physiotherapist",
    experience: "Specialist Care",
    rating: "5.0",
    intro:
      "Dr. Shilpesh is a Chiropractor and Physiotherapist dedicated to evidence-based, patient-centered care for musculoskeletal and spine-related conditions — combining detailed movement analysis, chiropractic adjustments and hands-on therapy for lasting recovery.",
    photo:
      "https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=800",
    path: "/doctors/dr-shilpesh-parekh",
    role: "Associate Chiropractor & Physiotherapist",
    seoTitle:
      "Dr. Shilpesh Kamleshbhai Parekh — Chiropractor & Physiotherapist in Ahmedabad | Precision Chiropractic",
    seoDescription:
      "Meet Dr. Shilpesh Kamleshbhai Parekh — Chiropractor and Physiotherapist at Precision Chiropractic & Spine Clinic, Ahmedabad. Evidence-based, patient-centered care for musculoskeletal and spine-related conditions using chiropractic adjustments, manual therapy, soft tissue release, cupping, acupuncture and functional rehabilitation.",
    bio: [
      "Dr. Shilpesh Kamleshbhai Parekh is a Chiropractor and Physiotherapist dedicated to providing evidence-based, patient-centered care for musculoskeletal and spine-related conditions.",
      "He is passionate about helping patients understand their condition by explaining it in simple, easy-to-understand language, ensuring they feel informed, confident, and actively involved throughout their recovery journey.",
      "Dr. Shilpesh combines detailed movement analysis with chiropractic adjustments, hands-on manual therapy, soft tissue release, cupping therapy, acupuncture, and functional rehabilitation to help patients reduce pain, restore mobility, and regain confidence in their daily activities. He believes that every patient is unique and develops personalized treatment plans tailored to each individual's condition, goals, and lifestyle.",
      "His philosophy is to empower patients rather than make them dependent on ongoing treatment. By identifying and treating the root cause of pain, restoring healthy movement patterns, improving strength and function, and educating patients on self-management strategies, Dr. Shilpesh aims to deliver lasting results — not just relieving pain but preventing future injuries and helping patients return to the activities they enjoy with confidence.",
    ],
    focuses: [
      "Spine & Musculoskeletal Conditions",
      "Chiropractic Adjustments",
      "Hands-On Manual Therapy",
      "Soft Tissue Release",
      "Cupping Therapy",
      "Acupuncture",
      "Functional Rehabilitation",
      "Movement Analysis",
    ],
    credentials: [
      "Chiropractor",
      "Physiotherapist",
      "Trained in soft tissue release, cupping therapy and acupuncture",
      "Associate Clinician — Precision Chiropractic & Spine Clinic, Ahmedabad",
    ],
    approach:
      "Dr. Shilpesh believes in empowering patients rather than making them dependent on ongoing treatment. His approach identifies and treats the root cause of pain, restores healthy movement patterns, improves strength and function, and educates patients on self-management strategies to deliver lasting results and prevent future injuries.",
    faqs: [
      {
        q: "What conditions does Dr. Shilpesh treat?",
        a: "Dr. Shilpesh treats musculoskeletal and spine-related conditions including back pain, neck pain, joint pain and postural issues using chiropractic adjustments, manual therapy, soft tissue release, cupping, acupuncture and functional rehabilitation.",
      },
      {
        q: "What treatment techniques does he use?",
        a: "He combines detailed movement analysis with chiropractic adjustments, hands-on manual therapy, soft tissue release, cupping therapy, acupuncture and functional rehabilitation, tailored to each patient's condition and goals.",
      },
      {
        q: "How can I book an appointment with Dr. Shilpesh?",
        a: `Call Precision Chiropractic & Spine Clinic at ${CONTACT.phoneDisplay} or visit the clinic in South Bopal, Ahmedabad to book a consultation.`,
      },
    ],
  },
  {
    slug: "dr-smit-mali",
    name: "Dr. Smit Dilip Mali",
    title: "Physiotherapist",
    specialty: "Physiotherapy",
    qualification: "Physiotherapist",
    experience: "Rehabilitation Specialist",
    rating: "5.0",
    intro:
      "Dr. Smit is a Physiotherapist committed to helping patients recover from pain and restore confidence through evidence-based rehabilitation, personalized care and clear, hands-on treatment techniques.",
    photo:
      "https://images.pexels.com/photos/5327583/pexels-photo-5327583.jpeg?auto=compress&cs=tinysrgb&w=800",
    path: "/doctors/dr-smit-mali",
    role: "Associate Physiotherapist",
    seoTitle:
      "Dr. Smit Dilip Mali — Physiotherapist in Ahmedabad | Precision Chiropractic & Spine Clinic",
    seoDescription:
      "Meet Dr. Smit Dilip Mali — Physiotherapist at Precision Chiropractic & Spine Clinic, Ahmedabad. Evidence-based rehabilitation, patient education, movement correction, hands-on therapy and progressive recovery programs for lasting, pain-free results.",
    bio: [
      "Dr. Smit Dilip Mali is a Physiotherapist committed to helping patients recover from pain and restore their confidence through evidence-based rehabilitation and personalized care.",
      "He enjoys thoroughly assessing each patient, explaining their condition in simple, easy-to-understand language, and guiding them through the recovery process with clear exercise instruction and hands-on treatment techniques.",
      "For Smit, the most rewarding part of his work is seeing patients experience reduced pain, improved movement, and renewed confidence in performing their daily activities.",
      "He believes lasting recovery begins by identifying and treating the root cause of the problem rather than simply managing symptoms. Every patient receives an individualized treatment plan based on their specific condition, goals, and functional needs — combining patient education, movement correction, hands-on therapy, and progressive rehabilitation to promote long-term results, prevent recurrence, and help patients return to an active, pain-free life with confidence.",
    ],
    focuses: [
      "Musculoskeletal Rehabilitation",
      "Movement Assessment & Correction",
      "Hands-On Manual Therapy",
      "Therapeutic Exercise",
      "Progressive Rehabilitation",
      "Injury Recovery",
      "Patient Education",
      "Return-to-Activity Programs",
    ],
    credentials: [
      "Qualified Physiotherapist",
      "Trained in evidence-based rehabilitation and manual therapy",
      "Associate Clinician — Precision Chiropractic & Spine Clinic, Ahmedabad",
    ],
    approach:
      "Dr. Smit believes lasting recovery begins by identifying and treating the root cause of the problem rather than simply managing symptoms. His approach combines patient education, movement correction, hands-on therapy, and progressive rehabilitation to promote long-term results and prevent recurrence.",
    faqs: [
      {
        q: "What does Dr. Smit specialize in?",
        a: "Dr. Smit specializes in evidence-based physiotherapy and rehabilitation for musculoskeletal conditions, focusing on movement correction, hands-on therapy and progressive recovery programs.",
      },
      {
        q: "How does he approach treatment?",
        a: "He thoroughly assesses each patient, explains the condition in simple language and delivers an individualized plan combining patient education, movement correction, hands-on therapy and progressive rehabilitation.",
      },
      {
        q: "How do I book with Dr. Smit?",
        a: `Call Precision Chiropractic & Spine Clinic at ${CONTACT.phoneDisplay} or visit the clinic in South Bopal, Ahmedabad.`,
      },
    ],
  },
  {
    slug: "dr-aanchal-yadav",
    name: "Dr. Aanchal Anil Yadav",
    title: "Physiotherapist",
    specialty: "Physiotherapy",
    qualification: "Physiotherapist",
    experience: "Musculoskeletal Rehab",
    rating: "5.0",
    intro:
      "Dr. Aanchal is a dedicated physiotherapy professional focused on helping patients recover from pain, restore movement, and improve quality of life through personalized rehabilitation and hands-on care.",
    photo:
      "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800",
    path: "/doctors/dr-aanchal-yadav",
    role: "Associate Physiotherapist",
    seoTitle:
      "Dr. Aanchal Anil Yadav — Physiotherapist in Ahmedabad | Precision Chiropractic & Spine Clinic",
    seoDescription:
      "Meet Dr. Aanchal Anil Yadav — Physiotherapist at Precision Chiropractic & Spine Clinic, Ahmedabad. Personalized rehabilitation combining therapeutic exercise, hands-on therapy, movement correction and patient education for lasting recovery.",
    bio: [
      "Dr. Aanchal Anil Yadav is a dedicated physiotherapy professional committed to helping patients recover from pain, restore movement, and improve their overall quality of life through personalized rehabilitation.",
      "She enjoys interacting with patients, understanding their concerns, and guiding them through recovery using the right combination of therapeutic exercises and hands-on treatment techniques.",
      "For Aanchal, the most fulfilling aspect of her work is witnessing her patients' progress — seeing them experience less pain, move more freely, and regain confidence in their daily activities.",
      "She believes every patient deserves an individualized treatment plan tailored to their specific condition, functional limitations, and personal goals. Her approach focuses on improving movement, building strength, correcting faulty movement patterns, and educating patients about their condition — helping them achieve lasting recovery, prevent future injuries, and maintain an active, healthy lifestyle independently.",
    ],
    focuses: [
      "Musculoskeletal Rehabilitation",
      "Therapeutic Exercise",
      "Hands-On Manual Therapy",
      "Movement Pattern Correction",
      "Strength & Conditioning",
      "Postural Rehabilitation",
      "Patient Education",
      "Injury Prevention",
    ],
    credentials: [
      "Qualified Physiotherapist",
      "Trained in therapeutic exercise and manual therapy techniques",
      "Associate Clinician — Precision Chiropractic & Spine Clinic, Ahmedabad",
    ],
    approach:
      "Dr. Aanchal focuses on individualized care — improving movement, building strength, correcting faulty movement patterns, and educating patients about their condition. By addressing the underlying cause of dysfunction and promoting long-term self-management, she helps patients achieve lasting recovery and maintain an active lifestyle.",
    faqs: [
      {
        q: "What does Dr. Aanchal treat?",
        a: "Dr. Aanchal treats musculoskeletal and movement-related conditions using personalized rehabilitation combining therapeutic exercise, hands-on therapy and patient education.",
      },
      {
        q: "What is her treatment style?",
        a: "She emphasizes individualized care — improving movement, building strength, correcting faulty patterns and educating patients so they can self-manage and stay active long-term.",
      },
      {
        q: "How do I book with Dr. Aanchal?",
        a: `Call Precision Chiropractic & Spine Clinic at ${CONTACT.phoneDisplay} or visit the clinic in South Bopal, Ahmedabad.`,
      },
    ],
  },
  {
    slug: "dr-shivangi-verma",
    name: "Dr. Shivangi Verma",
    title: "Physiotherapist",
    specialty: "Physiotherapy",
    qualification: "Physiotherapist",
    experience: "Rehabilitation Care",
    rating: "5.0",
    intro:
      "Dr. Shivangi is a compassionate physiotherapy professional passionate about helping patients overcome pain, restore mobility and improve quality of life through personalized, evidence-based rehabilitation.",
    photo:
      "https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=800",
    path: "/doctors/dr-shivangi-verma",
    role: "Associate Physiotherapist",
    seoTitle:
      "Dr. Shivangi Verma — Physiotherapist in Ahmedabad | Precision Chiropractic & Spine Clinic",
    seoDescription:
      "Meet Dr. Shivangi Verma — Physiotherapist at Precision Chiropractic & Spine Clinic, Ahmedabad. Compassionate, personalized rehabilitation combining hands-on therapy, evidence-based exercise, movement correction and patient education for lasting recovery.",
    bio: [
      "Dr. Shivangi Verma is a compassionate and dedicated physiotherapy professional who is passionate about helping patients overcome pain, restore mobility, and improve their quality of life through personalized rehabilitation.",
      "She enjoys building strong relationships with her patients, understanding their concerns, and guiding them throughout their recovery with a combination of hands-on therapy and evidence-based exercise programs.",
      "For Shivangi, the greatest satisfaction comes from seeing patients regain confidence, return to their daily activities, and achieve meaningful improvements in their health and well-being.",
      "She believes successful long-term recovery begins with understanding the root cause of a patient's condition rather than simply treating symptoms. Every treatment plan is individualized based on the patient's specific condition, lifestyle and goals — emphasizing movement correction, strength development, functional rehabilitation, patient education and gradual progression to promote lasting recovery, prevent future injuries and help patients maintain an active, pain-free life independently.",
    ],
    focuses: [
      "Musculoskeletal Rehabilitation",
      "Hands-On Therapy",
      "Evidence-Based Exercise Programs",
      "Movement Correction",
      "Strength Development",
      "Functional Rehabilitation",
      "Patient Education",
      "Injury Prevention",
    ],
    credentials: [
      "Qualified Physiotherapist",
      "Trained in evidence-based rehabilitation and hands-on therapy",
      "Associate Clinician — Precision Chiropractic & Spine Clinic, Ahmedabad",
    ],
    approach:
      "Dr. Shivangi emphasizes movement correction, strength development, functional rehabilitation, patient education and gradual progression. By addressing the root cause rather than symptoms, she helps patients achieve lasting recovery and maintain an active, pain-free life independently.",
    faqs: [
      {
        q: "What does Dr. Shivangi treat?",
        a: "Dr. Shivangi treats musculoskeletal and movement-related conditions using personalized rehabilitation combining hands-on therapy and evidence-based exercise programs.",
      },
      {
        q: "How does she approach recovery?",
        a: "She focuses on the root cause rather than symptoms — using movement correction, strength development, functional rehab, patient education and gradual progression for lasting recovery.",
      },
      {
        q: "How do I book with Dr. Shivangi?",
        a: `Call Precision Chiropractic & Spine Clinic at ${CONTACT.phoneDisplay} or visit the clinic in South Bopal, Ahmedabad.`,
      },
    ],
  },
];
