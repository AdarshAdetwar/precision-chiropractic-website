import { createFileRoute } from "@tanstack/react-router";
import { createSeoHead } from "@/lib/seo";
import { SITE } from "@/config/site";

import Hero from "../components/home/Hero";
import SymptomPathway from "../components/home/SymptomPathway";
import About from "../components/home/About";
import Doctors from "../components/home/Doctors";
import Journey from "../components/home/Journey";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Services from "../components/home/Services";
import Gallery from "../components/home/Gallery";
import Testimonials from "../components/about/Testimonials";
import FAQ from "../components/home/FAQ";
import Contact from "../components/home/Contact";

function HomePageRoute() {
  return (
    <>
      {/* Hero: who we are, the confident opening */}
      <Hero />
      {/* What brings you here today? — interactive symptom -> treatment pathway */}
      <SymptomPathway />
      {/* Establish the clinic's philosophy and credibility */}
      <About />
      {/* Meet your specialist */}
      <Doctors />
      {/* How diagnosis and treatment work, step by step */}
      <Journey />
      {/* Why patients choose us — reinforcement before the proof */}
      <WhyChooseUs />
      {/* Browse the full range of treatments */}
      <Services />
      {/* A guided tour of the clinic */}
      <Gallery />
      {/* Patient stories + Google reviews */}
      <Testimonials />
      <FAQ />
      {/* Book a consultation */}
      <Contact />
    </>
  );
}

export const Route = createFileRoute("/")({
  head: () =>
    createSeoHead({
      title: "Best Chiropractor in Ahmedabad | Precision Chiropractic & Spine Clinic",
      description:
        "Looking for the best chiropractor in Ahmedabad? Precision Chiropractic & Spine Clinic offers evidence-based spinal adjustments, physiotherapy, and pain relief care in South Bopal, Ahmedabad.",
      canonical: "/",
      ogType: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Precision Chiropractic & Spine Clinic",
        description:
          "Evidence-based chiropractic care, physiotherapy, and pain management in South Bopal, Ahmedabad.",
        url: `${SITE.url}/`,
      },
    }),
  component: HomePageRoute,
});
