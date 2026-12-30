"use client";

import { useCallback, useEffect, useState } from "react";
import { getGsap } from "@/lib/gsap";
import {
  ENQUIRY_TYPE_OPTIONS,
  EnquiryPreset,
  PLANNING_FOR_OPTIONS,
} from "@/data/retreat";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SeniorWellnessSection } from "@/components/SeniorWellnessSection";
import { StaySection } from "@/components/StaySection";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { DiningSection } from "@/components/DiningSection";
import { GallerySection } from "@/components/GallerySection";
import { FaqSection } from "@/components/FaqSection";
import { PlanVisitSection } from "@/components/PlanVisitSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppBubble } from "@/components/WhatsAppBubble";

export function RetreatPageClient() {
  const [planningFor, setPlanningFor] = useState<string>(
    PLANNING_FOR_OPTIONS[1]
  );
  const [enquiryType, setEnquiryType] = useState<string>(
    ENQUIRY_TYPE_OPTIONS[0]
  );

  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const handleEnquirePreset = useCallback((preset: EnquiryPreset) => {
    if (
      preset.planningFor &&
      PLANNING_FOR_OPTIONS.includes(
        preset.planningFor as (typeof PLANNING_FOR_OPTIONS)[number]
      )
    ) {
      setPlanningFor(preset.planningFor);
    }
    if (
      preset.enquiryType &&
      ENQUIRY_TYPE_OPTIONS.includes(
        preset.enquiryType as (typeof ENQUIRY_TYPE_OPTIONS)[number]
      )
    ) {
      setEnquiryType(preset.enquiryType);
    }
    const el = document.getElementById("plan-visit");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content">
        <HeroSection onEnquirePreset={handleEnquirePreset} />
        <AboutSection />
        <ServicesSection onEnquirePreset={handleEnquirePreset} />
        <SeniorWellnessSection onEnquirePreset={handleEnquirePreset} />
        <StaySection onEnquirePreset={handleEnquirePreset} />
        <ExperiencesSection onEnquirePreset={handleEnquirePreset} />
        <DiningSection />
        <GallerySection />
        <FaqSection onEnquirePreset={handleEnquirePreset} />
        <PlanVisitSection
          planningFor={planningFor}
          enquiryType={enquiryType}
          onPlanningForChange={setPlanningFor}
          onEnquiryTypeChange={setEnquiryType}
        />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}
