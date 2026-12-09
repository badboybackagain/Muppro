"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { EnquiryPreset, RETREAT_BRAND, RETREAT_IMAGES } from "@/data/retreat";

interface HeroSectionProps {
  onEnquirePreset?: (preset: EnquiryPreset) => void;
}

export function HeroSection({ onEnquirePreset }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (curtainRef.current) {
          tl.to(curtainRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "expo.inOut",
          });
        }

        tl.fromTo(
          ".hero-image-scale",
          { scale: 1.06 },
          { scale: 1.01, duration: 1.5, ease: "power2.out" },
          "-=0.5"
        ).fromTo(
          ".hero-stagger",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=1.05"
        );

        // Gentle continuous scroll parallax on hero background
        if (bgRef.current && sectionRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (curtainRef.current) {
          gsap.set(curtainRef.current, { display: "none" });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-forest-deep text-ivory"
    >
      {/* Initial Page-Loading Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-ivory text-forest"
      >
        <div className="flex items-center justify-center">
          <Image
            src={RETREAT_BRAND.logo}
            alt="MUPPRA logo"
            width={640}
            height={586}
            className="h-24 w-auto object-contain sm:h-28"
            priority
          />
        </div>
      </div>

      {/* Full-bleed Parallax Background */}
      <div
        ref={bgRef}
        className="hero-image-scale pointer-events-none absolute inset-0 -top-[8%] h-[116%] w-full will-change-transform"
      >
        <Image
          src={RETREAT_IMAGES.hero.src}
          alt={RETREAT_IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Layered cinematic scrim for crisp editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/50 to-forest-deep/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/30 to-transparent" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-between px-5 pb-6 pt-[4.5rem] sm:px-8 sm:pb-10 sm:pt-24 lg:px-12 lg:pb-12 lg:pt-28">
        <div className="my-auto -translate-y-3 max-w-2xl py-2 sm:translate-y-0 sm:py-8">
          <div className="hero-stagger mb-3 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-forest-deep/65 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm sm:mb-4 sm:px-4 sm:tracking-[0.22em]">
            <Sparkles className="h-3.5 w-3.5 text-sage" />
            <span>{RETREAT_BRAND.heroEyebrow}</span>
          </div>

          <h1 className="hero-stagger font-serif text-[2.45rem] font-normal leading-[1.04] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[4.85rem]">
            A Peaceful Retreat
            <span className="mt-1 block font-serif italic text-sage">
              for Every Generation.
            </span>
          </h1>

          <ul className="hero-stagger mt-4 max-w-xl space-y-2.5 text-[15px] font-normal leading-relaxed text-ivory sm:mt-5 sm:text-[17px]">
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
              />
              <span>
                Nature, Ayurvedic traditions &amp; mindful living in Bhukum.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
              />
              <span>
                A peaceful sanctuary for families, parents &amp; elders to unwind.
              </span>
            </li>
          </ul>

          <div className="hero-stagger mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <a
              href="#plan-visit"
              onClick={(e) => {
                e.preventDefault();
                if (onEnquirePreset) {
                  onEnquirePreset({
                    enquiryType: "Family Wellness Retreat",
                    sourceLabel: "Hero — Plan Your Wellness Stay",
                  });
                } else {
                  scrollTo("plan-visit");
                }
              }}
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-all duration-300 hover:bg-cream sm:gap-2.5 sm:px-7 sm:py-3.5 sm:tracking-[0.17em]"
            >
              Plan Your Wellness Stay
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#stay"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("stay");
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ivory/45 bg-forest-deep/35 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-ivory/15 sm:px-7 sm:py-3.5 sm:tracking-[0.17em]"
            >
              Explore Wellness Stays
            </a>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="hero-scroll-cue flex items-center justify-between border-t border-ivory/15 pt-4 sm:pt-5">
          <span className="text-[11px] uppercase tracking-[0.22em] text-ivory/75">
            {RETREAT_BRAND.locationLabel} · Scroll to explore
          </span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("about");
            }}
            aria-label="Scroll down to About section"
            className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-ivory"
          >
            <span className="hidden sm:inline">Explore</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 transition-transform duration-300 group-hover:translate-y-1">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
