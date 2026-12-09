"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Trees, HeartHandshake, Sparkles } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { RETREAT_BRAND, RETREAT_IMAGES } from "@/data/retreat";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Ayurvedic Heritage",
    text: "Rooted in Kerala Ayurveda since 1940 and Pune since 1997—clinical care on muppra.com, serene stays at Bhukum.",
  },
  {
    icon: Trees,
    title: "25–27 Acre Green Campus",
    text: "Level garden paths, 100+ Tharparkar cows, green lawns, and Pathyam vegetarian meals near Pune.",
  },
  {
    icon: HeartHandshake,
    title: "Peaceful Mindful Living",
    text: "A calm, alcohol-free sanctuary created for families and guests seeking restorative rest together.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        // Clip-path editorial reveal for primary & overlapping images
        gsap.fromTo(
          ".about-mask-main",
          { clipPath: "inset(14% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-mask-main",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".about-mask-offset",
          { clipPath: "inset(0% 0% 18% 0%)", y: 40 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-mask-offset",
              start: "top 85%",
              once: true,
            },
          }
        );

        // Subtle vertical depth parallax between the overlapping frames
        gsap.to(".about-parallax-slow", {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".about-parallax-fast", {
          y: 26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="paper-grain relative scroll-mt-20 overflow-hidden bg-cream py-10 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6">
            <p className="about-reveal text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              About MUPPRA Retreat
            </p>
            <h2 className="about-reveal mt-4 font-serif text-4xl font-normal leading-[1.1] text-forest sm:text-5xl lg:text-[3.4rem]">
              More than a stay—{" "}
              <span className="italic text-clay">
                a sanctuary rooted in Ayurveda.
              </span>
            </h2>

            <div className="about-reveal mt-5 space-y-4 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              <p>
                Set across 25–27 lush acres in Khatpewadi, Bhukum—just 20 minutes
                from Chandni Chowk—MUPPRA blends peaceful cottages, flat garden
                walks, our 100+ cow Goshala, and nourishing Pathyam meals.
              </p>
              <p>
                While{" "}
                <a
                  href={RETREAT_BRAND.hospitalWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-forest underline decoration-clay/45 underline-offset-4 transition-colors hover:text-clay"
                >
                  muppra.com
                </a>{" "}
                serves clinical consultations and hospital treatments, our Bhukum
                retreat welcomes families and wellness seekers for restful stays
                and traditional rejuvenation.
              </p>
            </div>

            {/* Editorial Highlights Strip */}
            <div className="about-reveal mt-7 grid grid-cols-1 gap-4 border-t border-ink/12 pt-6 sm:mt-10 sm:grid-cols-3 sm:gap-6 sm:pt-8">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="space-y-2.5">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage/55 text-forest">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-forest">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="about-reveal mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#senior-retreat"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("senior-retreat")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-olive"
              >
                Explore Senior Wellness Stays
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Overlapping Asymmetrical Photography */}
          <div className="relative lg:col-span-6 lg:pl-8">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Primary Tall Frame */}
              <div className="about-parallax-slow about-mask-main relative ml-auto w-[86%] overflow-hidden bg-sage/30 sm:w-[78%]">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={RETREAT_IMAGES.aboutCourtyard.src}
                    alt={RETREAT_IMAGES.aboutCourtyard.alt}
                    fill
                    sizes="(max-width: 1024px) 85vw, 38vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Overlapping Offset Botanical Frame */}
              <div className="about-parallax-fast about-mask-offset relative -mt-32 w-[56%] border-8 border-cream bg-cream shadow-xl sm:-mt-44 sm:w-[52%]">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={RETREAT_IMAGES.aboutCanopy.src}
                    alt={RETREAT_IMAGES.aboutCanopy.alt}
                    fill
                    sizes="(max-width: 1024px) 55vw, 24vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>

              {/* Subtle Architectural Caption Badge */}
              <div className="about-reveal mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-4 text-[11px] uppercase tracking-[0.18em] text-ink-secondary sm:tracking-[0.2em]">
                <span>Khatpewadi Campus · Bhukum</span>
                <span>20–30 min from Chandni Chowk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
