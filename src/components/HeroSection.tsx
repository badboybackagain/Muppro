"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Pause, Play, Sparkles } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { EnquiryPreset, RETREAT_BRAND, RETREAT_IMAGES } from "@/data/retreat";

interface HeroSectionProps {
  onEnquirePreset?: (preset: EnquiryPreset) => void;
}

interface HeroSlide {
  id: string;
  indicatorNumber: string;
  indicatorLabel: string;
  eyebrow: string;
  headingTop: string;
  headingAccent?: string;
  tagline?: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
  alt: string;
  objectPositionClass: string;
}

const SLIDE_INTERVAL_MS = 6500;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "authentic-ayurveda",
    indicatorNumber: "01",
    indicatorLabel: "Authentic Ayurveda",
    eyebrow: "ROOTED IN AUTHENTIC AYURVEDA",
    headingTop: "Why We Choose to Be Called",
    headingAccent: "an Ayurvedic Hospital",
    tagline:
      "Because Ayurveda Is More Than Wellness. It Is a Science of Healing.",
    description:
      "Discover an approach to healthcare rooted in Ayurvedic traditions, individual care and holistic well-being.",
    primaryCta: "Discover Our Philosophy",
    secondaryCta: "Enquire Now",
    image: RETREAT_IMAGES.heroKeralaSanctuary.src,
    alt: RETREAT_IMAGES.heroKeralaSanctuary.alt,
    objectPositionClass: "object-[76%_center] sm:object-center",
  },
  {
    id: "philosophy",
    indicatorNumber: "02",
    indicatorLabel: "Philosophy",
    eyebrow: "OUR PHILOSOPHY",
    headingTop: "Not a Spa. Not a Resort.",
    headingAccent: "A Place for Healing.",
    tagline: "Because true healing goes beyond relaxation.",
    description:
      "Authentic Ayurvedic care, personalised treatments and traditional wisdom come together at MUPPRA.",
    primaryCta: "Explore MUPPRA",
    secondaryCta: "Enquire Now",
    image: RETREAT_IMAGES.heroAyurvedaPrep.src,
    alt: RETREAT_IMAGES.heroAyurvedaPrep.alt,
    objectPositionClass: "object-[72%_center] sm:object-center",
  },
  {
    id: "peaceful-living",
    indicatorNumber: "03",
    indicatorLabel: "Peaceful Living",
    eyebrow: "NATURE · AYURVEDA · PEACEFUL LIVING",
    headingTop: "A Peaceful Retreat",
    headingAccent: "for Every Generation.",
    description:
      "Experience the harmony of nature, Ayurveda and mindful living. A peaceful environment to rest, rejuvenate and reconnect.",
    primaryCta: "Plan Your Stay",
    secondaryCta: "Explore Experiences",
    image: RETREAT_IMAGES.hero.src,
    alt: RETREAT_IMAGES.hero.alt,
    objectPositionClass: "object-[68%_center] sm:object-center",
  },
];

export function HeroSection({ onEnquirePreset }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hasFocusInside, setHasFocusInside] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  const prevSlideRef = useRef(0);
  const isPaused = userPaused || hasFocusInside || isTabHidden;

  // Initial ivory logo curtain + first slide reveal
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        if (curtainRef.current) {
          gsap.set(curtainRef.current, { display: "none" });
        }
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (curtainRef.current) {
        intro.to(curtainRef.current, {
          yPercent: -100,
          duration: 0.5,
          ease: "expo.inOut",
        });
      }

      const firstBg = bgRefs.current[0];
      const firstContent = contentRefs.current[0];

      if (firstBg) {
        intro.fromTo(
          firstBg,
          { scale: 1.09, x: 24 },
          {
            scale: 1.0,
            x: 0,
            duration: 1.6,
            ease: "power2.out",
            clearProps: "x",
          },
          "-=0.45"
        );
      }

      if (firstContent) {
        const items = firstContent.querySelectorAll(".hero-slide-item");
        intro.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.09,
            clearProps: "transform",
          },
          "-=1.1"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Pause autoplay when browser tab is inactive, and pre-warm Slide 2 & 3 after mount
  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    const warmTimer = window.setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((slide) => {
        const img = new window.Image();
        img.src = slide.image;
      });
    }, 600);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(warmTimer);
    };
  }, []);

  // GSAP cinematic crossfade + subtle scale + staggered text transition on slide change
  useEffect(() => {
    const prevIdx = prevSlideRef.current;
    if (prevIdx === activeSlide) return;
    prevSlideRef.current = activeSlide;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const { gsap } = getGsap();
    const prevBg = bgRefs.current[prevIdx];
    const nextBg = bgRefs.current[activeSlide];
    const prevContent = contentRefs.current[prevIdx];
    const nextContent = contentRefs.current[activeSlide];

    if (prefersReduced) {
      if (prevBg) gsap.set(prevBg, { opacity: 0 });
      if (nextBg) gsap.set(nextBg, { opacity: 1, scale: 1 });
      if (prevContent) gsap.set(prevContent, { opacity: 0 });
      if (nextContent) gsap.set(nextContent, { opacity: 1 });
      return;
    }

    // Prevent overlapping text/bg tweens if slides switch rapidly
    bgRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.killTweensOf(el);
      if (i !== prevIdx && i !== activeSlide) gsap.set(el, { opacity: 0 });
    });
    contentRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.killTweensOf(el);
      gsap.killTweensOf(el.querySelectorAll(".hero-slide-item"));
      if (i !== prevIdx && i !== activeSlide) gsap.set(el, { opacity: 0 });
    });

    const tl = gsap.timeline();

    if (prevBg) {
      tl.to(
        prevBg,
        {
          opacity: 0,
          scale: 1.05,
          x: -24,
          duration: 1.05,
          ease: "power2.inOut",
          clearProps: "x",
        },
        0
      );
    }
    if (nextBg) {
      tl.fromTo(
        nextBg,
        { opacity: 0, scale: 1.08, x: 28 },
        {
          opacity: 1,
          scale: 1.0,
          x: 0,
          duration: 1.2,
          ease: "power2.out",
          clearProps: "x",
        },
        0
      );
    }

    if (prevContent) {
      tl.to(
        prevContent,
        { opacity: 0, y: -14, duration: 0.38, ease: "power2.in" },
        0
      );
    }

    if (nextContent) {
      const items = nextContent.querySelectorAll(".hero-slide-item");
      tl.set(nextContent, { opacity: 1, y: 0 }, 0.42).fromTo(
        items,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.34
      );
    }

    return () => {
      tl.kill();
    };
  }, [activeSlide]);

  // GSAP progress bar + automatic 6.5s looping slide timer
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const { gsap } = getGsap();

    progressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      gsap.killTweensOf(bar);
      if (idx !== activeSlide) {
        gsap.set(bar, { scaleX: 0 });
      }
    });

    const activeBar = progressRefs.current[activeSlide];
    if (prefersReduced || isPaused) {
      if (activeBar) gsap.set(activeBar, { scaleX: isPaused ? 0.35 : 0 });
      return;
    }

    let progressTween: gsap.core.Tween | undefined;
    if (activeBar) {
      progressTween = gsap.fromTo(
        activeBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_INTERVAL_MS / 1000,
          ease: "none",
        }
      );
    }

    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.clearTimeout(timer);
      progressTween?.kill();
    };
  }, [activeSlide, isPaused]);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const offset = id === "home" ? 0 : 82;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, []);

  const handlePrimaryAction = (slideIndex: number) => {
    if (slideIndex === 0) {
      scrollToSection("about");
      return;
    }
    if (slideIndex === 1) {
      scrollToSection("stay");
      return;
    }
    if (onEnquirePreset) {
      onEnquirePreset({
        enquiryType: "Family Wellness Retreat",
        sourceLabel: "Hero Slide 3 — Plan Your Stay",
      });
    } else {
      scrollToSection("plan-visit");
    }
  };

  const handleSecondaryAction = (slideIndex: number) => {
    if (slideIndex === 2) {
      scrollToSection("experiences");
      return;
    }
    if (onEnquirePreset) {
      onEnquirePreset({
        enquiryType: "Ayurvedic Wellness Stay",
        sourceLabel: `Hero Slide ${slideIndex + 1} — Enquire Now`,
      });
    } else {
      scrollToSection("plan-visit");
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="MUPPRA Ayurvedic Healthcare and Nature Retreat"
      onFocusCapture={() => setHasFocusInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHasFocusInside(false);
        }
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#181612] text-ivory"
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

      {/* Background Image Layers (Bright Natural Colors + Subtle Directional Readability Scrim) */}
      <div className="pointer-events-none absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            ref={(el) => {
              bgRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className="absolute inset-0 will-change-transform"
            style={{ opacity: idx === 0 ? 1 : 0 }}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              loading={idx === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className={`object-cover ${slide.objectPositionClass}`}
            />
            {idx === 0 && (
              <div className="absolute inset-0 bg-linear-to-b from-transparent from-20% via-[#161411]/45 via-50% to-transparent to-75% lg:hidden" />
            )}
          </div>
        ))}

        {/* Localized dark scrim behind left text & bottom bar — keeps right photography vibrant */}
        <div className="absolute inset-0 bg-[#0d1912]/35 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1912]/84 via-[#0d1912]/52 via-50% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1912]/55 via-transparent to-[#0d1912]/20" />
      </div>

      {/* Balanced Hero Content Stage */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-between px-5 pb-5 pt-[4.5rem] sm:px-8 sm:pb-8 sm:pt-24 lg:px-12 lg:pb-10 lg:pt-24">
        {/* Stacked CSS Grid locks height cleanly across all 3 slides (Zero CLS) */}
        <div className="my-auto -translate-y-2 grid max-w-3xl py-1 sm:translate-y-0 sm:py-6">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                ref={(el) => {
                  contentRefs.current[idx] = el;
                }}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`col-start-1 row-start-1 flex flex-col justify-center ${
                  isActive ? "pointer-events-auto z-10" : "pointer-events-none z-0"
                }`}
                style={{ opacity: idx === 0 ? 1 : 0 }}
              >
                <div className="hero-slide-item mb-2.5 inline-flex w-fit max-w-full items-center gap-1.5 rounded-full border border-ivory/30 bg-[#161411]/45 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.11em] text-ivory backdrop-blur-sm sm:mb-4 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em]">
                  <Sparkles className="h-3 w-3 shrink-0 text-sage sm:h-3.5 sm:w-3.5" />
                  <span className="truncate">{slide.eyebrow}</span>
                </div>

                {idx === 0 ? (
                  <h1 className="hero-slide-item font-serif text-[clamp(1.85rem,4vw,2.85rem)] font-normal leading-[1.12] tracking-tight text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    {slide.headingTop}
                    {slide.headingAccent && (
                      <span className="mt-1 block font-serif italic text-clay-light">
                        {slide.headingAccent}
                      </span>
                    )}
                  </h1>
                ) : (
                  <h2 className="hero-slide-item font-serif text-[clamp(1.85rem,4vw,2.85rem)] font-normal leading-[1.12] tracking-tight text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    {slide.headingTop}
                    {slide.headingAccent && (
                      <span className="mt-1 block font-serif italic text-clay-light">
                        {slide.headingAccent}
                      </span>
                    )}
                  </h2>
                )}

                {slide.tagline && (
                  <p className="hero-slide-item mt-2.5 max-w-2xl font-serif text-base italic leading-snug text-ivory/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:mt-3 sm:text-lg lg:text-xl">
                    {slide.tagline}
                  </p>
                )}

                <p className="hero-slide-item mt-2 max-w-xl text-[15px] font-normal leading-relaxed text-ivory/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:mt-2.5 sm:text-base">
                  {slide.description}
                </p>

                <div className="hero-slide-item mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handlePrimaryAction(idx)}
                    className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-all duration-300 hover:bg-cream sm:gap-2.5 sm:px-7 sm:py-3.5 sm:tracking-[0.17em]"
                  >
                    <span>{slide.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleSecondaryAction(idx)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ivory/45 bg-[#161411]/40 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-ivory/15 sm:px-7 sm:py-3.5 sm:tracking-[0.17em]"
                  >
                    <span>{slide.secondaryCta}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Minimal Slide Indicators & Accessible Pause/Play Control */}
        <div className="flex flex-nowrap items-end justify-between gap-2.5 border-t border-ivory/20 pt-3.5 pr-14 sm:items-center sm:gap-4 sm:pt-4 sm:pr-0">
          <div
            role="tablist"
            aria-label="Hero slides"
            className="grid flex-1 grid-cols-3 items-end gap-2 sm:flex sm:max-w-2xl sm:items-center sm:gap-6"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isSelected = idx === activeSlide;
              const mobileShort =
                idx === 0
                  ? "Ayurveda"
                  : idx === 1
                    ? "Healing"
                    : "Retreat";
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlide(idx)}
                  className="group flex min-w-0 flex-col justify-end gap-1.5 text-left transition-opacity"
                >
                  <span
                    className={`block truncate text-[9.5px] font-medium uppercase tracking-[0.04em] transition-colors sm:text-[11px] sm:tracking-[0.18em] ${
                      isSelected
                        ? "text-ivory"
                        : "text-ivory/65 group-hover:text-ivory/90"
                    }`}
                  >
                    <span className="sm:hidden">
                      {slide.indicatorNumber} · {mobileShort}
                    </span>
                    <span className="hidden sm:inline">
                      {slide.indicatorNumber} — {slide.indicatorLabel}
                    </span>
                  </span>
                  <span className="block h-[2px] w-full overflow-hidden bg-ivory/20">
                    <span
                      ref={(el) => {
                        progressRefs.current[idx] = el;
                      }}
                      className="block h-full w-full origin-left scale-x-0 bg-ivory"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            aria-label={userPaused ? "Play slide autoplay" : "Pause slide autoplay"}
            aria-pressed={userPaused}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/35 bg-[#161411]/45 text-ivory backdrop-blur-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-forest"
          >
            {userPaused ? (
              <Play className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
