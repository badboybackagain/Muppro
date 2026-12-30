"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Compass, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { EnquiryPreset, EXPERIENCES } from "@/data/retreat";

const MOBILE_SLIDES = [...EXPERIENCES, EXPERIENCES[0]];

interface ExperiencesSectionProps {
  onEnquirePreset?: (preset: EnquiryPreset) => void;
}

export function ExperiencesSection({
  onEnquirePreset,
}: ExperiencesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const desktopTriggerRef = useRef<{ start: number; end: number } | null>(null);

  const [mobileSlide, setMobileSlide] = useState(0);
  const [animateSlide, setAnimateSlide] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: controlled pinned horizontal scroll journey (unchanged)
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          const wrapper = pinWrapperRef.current;
          if (!track || !wrapper) return;

          const getDistance = () => {
            const innerWidth = Math.max(0, wrapper.clientWidth - 96);
            return Math.max(0, track.scrollWidth - innerWidth);
          };

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              pin: true,
              scrub: 0.9,
              invalidateOnRefresh: true,
              end: () => `+=${getDistance()}`,
              onUpdate: (self) => {
                desktopTriggerRef.current = { start: self.start, end: self.end };
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });
          if (tween.scrollTrigger) {
            desktopTriggerRef.current = {
              start: tween.scrollTrigger.start,
              end: tween.scrollTrigger.end,
            };
          }

          gsap.utils.toArray<HTMLElement>(".exp-panel-img").forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.08 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: img,
                  containerAnimation: tween,
                  start: "left right",
                  end: "center center",
                  scrub: true,
                },
              }
            );
          });

          ScrollTrigger.refresh();
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Track when mobile carousel enters viewport so it starts scrolling promptly
  useEffect(() => {
    const el = mobileCarouselRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mobile/Tablet (<1024px): quick start (1.1s) then circular auto-scroll every 2.2s
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isPaused || !inView) return;

    const advance = () => {
      if (window.innerWidth >= 1024) return;
      setAnimateSlide(true);
      setMobileSlide((prev) =>
        prev >= EXPERIENCES.length ? EXPERIENCES.length : prev + 1
      );
    };

    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      advance();
      intervalId = window.setInterval(advance, 2200);
    }, 1100);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [isPaused, inView]);

  // Seamless circular wrap-around when reaching the cloned first slide
  useEffect(() => {
    if (mobileSlide !== EXPERIENCES.length) return;
    const timeout = window.setTimeout(() => {
      setAnimateSlide(false);
      setMobileSlide(0);
    }, 550);
    return () => window.clearTimeout(timeout);
  }, [mobileSlide]);

  // Re-enable CSS transition cleanly after instant snap back to index 0
  useEffect(() => {
    if (animateSlide) return;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setAnimateSlide(true));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [animateSlide]);

  const activeDot = mobileSlide % EXPERIENCES.length;

  const goToPrev = () => {
    setAnimateSlide(true);
    setMobileSlide((prev) =>
      prev <= 0 ? EXPERIENCES.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setAnimateSlide(true);
    setMobileSlide((prev) =>
      prev >= EXPERIENCES.length ? 1 : prev + 1
    );
  };

  const stepDesktopTrack = (dir: "prev" | "next") => {
    const trig = desktopTriggerRef.current;
    if (!trig) return;
    const step = (trig.end - trig.start) / Math.max(1, EXPERIENCES.length - 2);
    const targetY = Math.max(
      trig.start,
      Math.min(trig.end, window.scrollY + (dir === "next" ? step : -step))
    );
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-sage/35 text-ink"
    >
      {/* Desktop Pinned Container */}
      <div
        ref={pinWrapperRef}
        className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-14 sm:px-8 sm:py-16 lg:min-h-screen lg:px-12 lg:pb-6 lg:pt-20"
      >
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ink/12 pb-4 sm:mb-8 sm:pb-5 lg:mb-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              <Compass className="h-3.5 w-3.5" />
              <span>Retreat Experiences &amp; Slow Living</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-normal leading-[1.08] text-forest sm:text-4xl lg:text-[2.65rem]">
              Traditional wellness,{" "}
              <span className="italic text-clay">
                nature &amp; unhurried living.
              </span>
            </h2>
          </div>

          <div className="max-w-sm space-y-2.5">
            <p className="text-sm leading-relaxed text-ink-secondary">
              Ayurvedic relaxation sessions on enquiry, our 100+ cow Goshala,
              flat 25-acre garden walks, restful cottages, Pathyam food, and
              calm family gathering spaces.
            </p>
            <button
              type="button"
              onClick={() =>
                onEnquirePreset?.({
                  enquiryType: "Ayurvedic Wellness Stay",
                  sourceLabel: "Experiences — Ayurvedic Sessions",
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest underline decoration-clay/50 underline-offset-4 transition-colors hover:text-clay"
            >
              <span>Enquire About Ayurvedic Sessions</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            {/* Desktop Scroll Progress Hairline + Step Arrows */}
            <div className="hidden items-center gap-3 lg:flex">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink-secondary">
                Scroll to glide
              </span>
              <div className="h-[2px] flex-1 overflow-hidden bg-ink/15">
                <div
                  ref={progressRef}
                  className="h-full w-full origin-left scale-x-0 bg-forest transition-transform duration-75"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepDesktopTrack("prev")}
                  aria-label="Previous experience card"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 bg-ivory text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepDesktopTrack("next")}
                  aria-label="Next experience card"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 bg-ivory text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Stepped Circular Carousel (<1024px) */}
        <div
          ref={mobileCarouselRef}
          className="lg:hidden"
          onTouchStart={(e) => {
            setIsPaused(true);
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartX.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            if (startX !== null && endX !== null) {
              const delta = startX - endX;
              if (delta > 40) goToNext();
              if (delta < -40) goToPrev();
            }
            touchStartX.current = null;
            setIsPaused(false);
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className={`flex ${
                animateSlide
                  ? "transition-transform duration-500 ease-out"
                  : ""
              }`}
              style={{ transform: `translateX(-${mobileSlide * 100}%)` }}
            >
              {MOBILE_SLIDES.map((exp, idx) => {
                const isClone = idx === EXPERIENCES.length;
                return (
                  <div
                    key={`${exp.id}-m-${idx}`}
                    aria-hidden={isClone || undefined}
                    className="w-full shrink-0"
                  >
                    <article className="mx-auto flex max-w-md flex-col justify-between border border-ink/10 bg-ivory p-4 sm:p-5">
                      <div>
                        <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-sage/30">
                          <Image
                            src={exp.image}
                            alt={exp.alt}
                            fill
                            sizes="(max-width: 640px) 92vw, 448px"
                            className="object-cover"
                          />
                        </div>

                        <div className="mt-4 flex items-baseline justify-between gap-3">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
                            {exp.tag}
                          </span>
                          <span className="font-serif text-xl italic text-ink/40">
                            {exp.number}
                          </span>
                        </div>

                        {isClone ? (
                          <p className="mt-1.5 font-serif text-2xl font-normal text-forest">
                            {exp.title}
                          </p>
                        ) : (
                          <h3 className="mt-1.5 font-serif text-2xl font-normal text-forest">
                            {exp.title}
                          </h3>
                        )}

                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {exp.description}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Controls: < • • • • • > */}
          <div className="mx-auto mt-5 flex max-w-md items-center justify-between gap-4">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous experience"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-ivory text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-2">
              {EXPERIENCES.map((exp, idx) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => {
                    setAnimateSlide(true);
                    setMobileSlide(idx);
                  }}
                  aria-label={`View ${exp.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeDot === idx
                      ? "w-7 bg-forest"
                      : "w-2 bg-forest/25 hover:bg-forest/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next experience"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-ivory text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Horizontal Track (>=1024px) */}
        <div
          ref={trackRef}
          className="hidden lg:flex lg:w-max lg:flex-row lg:gap-6"
        >
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              className={`group flex flex-col justify-between border border-ink/10 bg-ivory p-3.5 transition-colors hover:border-olive/40 lg:w-[340px] lg:shrink-0 xl:w-[380px] ${
                idx % 2 === 1 ? "lg:mt-2" : ""
              }`}
            >
              <div>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-sage/30 lg:aspect-[16/9]">
                  <Image
                    src={exp.image}
                    alt={exp.alt}
                    fill
                    sizes="380px"
                    className="exp-panel-img object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-clay">
                    {exp.tag}
                  </span>
                  <span className="font-serif text-base italic text-ink/40">
                    {exp.number}
                  </span>
                </div>

                <h3 className="mt-1 font-serif text-lg font-normal text-forest xl:text-xl">
                  {exp.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary xl:text-[13px]">
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
