"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Phone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGsap } from "@/lib/gsap";
import {
  EnquiryPreset,
  RETREAT_CONTACT,
  RETREAT_IMAGES,
  STAY_FORMATS,
  buildWhatsAppUrl,
} from "@/data/retreat";

const MOBILE_STAY_SLIDES = [...STAY_FORMATS, STAY_FORMATS[0]];

interface StaySectionProps {
  onEnquirePreset?: (preset: EnquiryPreset) => void;
}

export function StaySection({ onEnquirePreset }: StaySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(STAY_FORMATS[0].id);

  const [mobileSlide, setMobileSlide] = useState(0);
  const [animateSlide, setAnimateSlide] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const activeStay =
    STAY_FORMATS.find((item) => item.id === selectedId) ?? STAY_FORMATS[0];

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".stay-reveal", {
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

        gsap.fromTo(
          ".stay-image-clip",
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".stay-visuals",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.from(".stay-feature > *", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stay-feature",
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Track when mobile stay carousel is visible on screen
  useEffect(() => {
    const el = mobileCarouselRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mobile/Tablet (<1024px): quick start (1.3s) then circular auto-scroll every 3.0s
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isPaused || !inView) return;

    const advance = () => {
      if (window.innerWidth >= 1024) return;
      setAnimateSlide(true);
      setMobileSlide((prev) =>
        prev >= STAY_FORMATS.length ? STAY_FORMATS.length : prev + 1
      );
    };

    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      advance();
      intervalId = window.setInterval(advance, 3000);
    }, 1300);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [isPaused, inView]);

  // Seamless circular reset when reaching the cloned first slide
  useEffect(() => {
    if (mobileSlide !== STAY_FORMATS.length) return;
    const timeout = window.setTimeout(() => {
      setAnimateSlide(false);
      setMobileSlide(0);
    }, 550);
    return () => window.clearTimeout(timeout);
  }, [mobileSlide]);

  useEffect(() => {
    if (animateSlide) return;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setAnimateSlide(true));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [animateSlide]);

  const activeDot = mobileSlide % STAY_FORMATS.length;

  const goToPrev = () => {
    setAnimateSlide(true);
    setMobileSlide((prev) =>
      prev <= 0 ? STAY_FORMATS.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setAnimateSlide(true);
    setMobileSlide((prev) =>
      prev >= STAY_FORMATS.length ? 1 : prev + 1
    );
  };

  const enquiryMessage = `Hello Team MUPPRA, I would like to enquire about the "${activeStay.title}" (${activeStay.duration}) at your Bhukum retreat campus. Could you share available room options and details?`;

  return (
    <section
      id="stay"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-forest py-14 text-ivory sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="stay-reveal text-xs font-semibold uppercase tracking-[0.26em] text-sage">
              Accommodation &amp; Comfortable Stays
            </p>
            <h2 className="stay-reveal mt-3 font-serif text-4xl font-normal leading-[1.08] text-ivory sm:text-5xl lg:text-[3.4rem]">
              Quiet rooms shaped for{" "}
              <span className="italic text-clay-light">
                rest &amp; natural calm.
              </span>
            </h2>
          </div>

        </div>

        {/* Visual Editorial Spread */}
        <div className="stay-visuals mt-8 grid grid-cols-1 items-center gap-7 sm:mt-12 lg:grid-cols-[11fr_9fr] lg:gap-10 xl:gap-14">
          <div className="stay-image-clip group relative overflow-hidden bg-forest-deep lg:self-stretch">
            <div className="relative aspect-[16/10] w-full lg:h-full lg:aspect-auto lg:min-h-[28rem]">
              <Image
                src={RETREAT_IMAGES.stayInterior.src}
                alt={RETREAT_IMAGES.stayInterior.alt}
                fill
                sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-sage">
                    Bhukum Campus · Real Cottages
                  </span>
                  <p className="mt-1 font-serif text-xl text-ivory sm:text-2xl">
                    Red-brick cottages along manicured garden lawns
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="stay-feature max-w-xl">
            <p className="text-[11px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-sage">
              A meaningful break for every generation
            </p>
            <h3 className="mt-3 font-serif text-4xl font-normal leading-[1.06] text-ivory sm:text-5xl lg:text-[2.65rem] xl:text-5xl">
              Your Holiday.{" "}
              <span className="block italic text-cream">Their Peaceful Retreat.</span>
            </h3>
            <p className="mt-5 text-base leading-relaxed text-ivory/85">
              Planning a holiday with your family? If your parents prefer a
              quieter getaway, let them enjoy a refreshing retreat of their own
              at MUPPRA.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ivory/85">
              Surrounded by nature, peaceful accommodation, traditional meals
              and available Ayurvedic wellness experiences, they can relax and
              enjoy meaningful moments at their own pace.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sage">
              For independent short-term stays, the MUPPRA team will confirm
              whether the stay suits your parents? individual needs.
            </p>
            <button
              type="button"
              onClick={() =>
                onEnquirePreset?.({
                  planningFor: "My Parents",
                  enquiryType: "Senior Citizen Relaxation Stay",
                })
              }
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-cream sm:w-auto"
            >
              Enquire About a Stay
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Circular Stay Selector + Paired Description (<1024px) */}
        <div
          ref={mobileCarouselRef}
          className="stay-reveal mt-12 border-t border-ivory/15 pt-10 lg:hidden"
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
          {/* Synced Option Pills — All 3 Always Visible */}
          <div className="mb-5 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
            {STAY_FORMATS.map((stay, idx) => {
              const isSelected = activeDot === idx;
              return (
                <button
                  key={stay.id}
                  type="button"
                  onClick={() => {
                    setAnimateSlide(true);
                    setMobileSlide(idx);
                    setIsPaused(true);
                  }}
                  className={`rounded-full px-2 py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.08em] transition-colors sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em] ${
                    isSelected
                      ? "bg-ivory text-forest"
                      : "border border-ivory/25 text-ivory/80 hover:border-ivory/60 hover:text-ivory"
                  }`}
                >
                  0{idx + 1} · {stay.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Circular Sliding Cards (Option Header + Description Together) */}
          <div className="overflow-hidden">
            <div
              className={`flex ${
                animateSlide
                  ? "transition-transform duration-500 ease-out"
                  : ""
              }`}
              style={{ transform: `translateX(-${mobileSlide * 100}%)` }}
            >
              {MOBILE_STAY_SLIDES.map((stay, idx) => {
                const isClone = idx === STAY_FORMATS.length;
                const msg = `Hello Team MUPPRA, I would like to enquire about the "${stay.title}" (${stay.duration}) at your Bhukum retreat campus. Could you share available room options and details?`;
                const displayNumber = (idx % STAY_FORMATS.length) + 1;
                return (
                  <div
                    key={`${stay.id}-m-${idx}`}
                    aria-hidden={isClone || undefined}
                    className="w-full shrink-0"
                  >
                    <div className="flex flex-col justify-between border border-ivory/15 bg-forest-deep/65 p-5 sm:p-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/12 pb-4">
                          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-sage">
                            0{displayNumber} · {stay.idealFor}
                          </span>
                          <span className="rounded-full border border-sage/35 px-3 py-1 text-[10px] tracking-wider text-sage">
                            {stay.duration}
                          </span>
                        </div>

                        {isClone ? (
                          <p className="mt-5 font-serif text-2xl text-ivory sm:text-3xl">
                            {stay.title}
                          </p>
                        ) : (
                          <h3 className="mt-5 font-serif text-2xl text-ivory sm:text-3xl">
                            {stay.title}
                          </h3>
                        )}
                        <p className="mt-1 text-xs tracking-wide text-sage">
                          {stay.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
                          {stay.description}
                        </p>

                        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {stay.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 border-t border-ivory/12 pt-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                          <button
                            type="button"
                            tabIndex={isClone ? -1 : undefined}
                            onClick={() =>
                              onEnquirePreset?.({
                                planningFor: stay.defaultPlanningFor,
                                enquiryType: stay.defaultEnquiryType,
                                sourceLabel: stay.title,
                              })
                            }
                            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-cream sm:w-auto"
                          >
                            <span>Enquire About Stay Availability</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </button>

                          <a
                            href={buildWhatsAppUrl(msg)}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isClone ? -1 : undefined}
                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-ivory/35 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:w-auto"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            WhatsApp
                          </a>

                          <a
                            href={RETREAT_CONTACT.bhukumPhones[0].href}
                            tabIndex={isClone ? -1 : undefined}
                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-ivory/35 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:w-auto"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            Call {RETREAT_CONTACT.bhukumPhones[0].display}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Controls: < • • • > */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToPrev();
              }}
              aria-label="Previous stay option"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-forest-deep/60 text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-2">
              {STAY_FORMATS.map((stay, idx) => (
                <button
                  key={stay.id}
                  type="button"
                  onClick={() => {
                    setAnimateSlide(true);
                    setMobileSlide(idx);
                    setIsPaused(true);
                  }}
                  aria-label={`View ${stay.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeDot === idx
                      ? "w-7 bg-ivory"
                      : "w-2 bg-ivory/30 hover:bg-ivory/55"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToNext();
              }}
              aria-label="Next stay option"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-forest-deep/60 text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Interactive Stay Format Selector (Unchanged >=1024px) */}
        <div className="stay-reveal mt-10 hidden border-t border-ivory/15 pt-10 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Left Format Tabs */}
          <div className="flex flex-col divide-y divide-ivory/12 lg:col-span-5">
            {STAY_FORMATS.map((stay, idx) => {
              const isSelected = stay.id === selectedId;
              return (
                <button
                  key={stay.id}
                  type="button"
                  onClick={() => setSelectedId(stay.id)}
                  className={`group flex w-full items-start justify-between gap-4 py-6 text-left transition-all ${
                    isSelected ? "opacity-100" : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
                      0{idx + 1} · {stay.duration}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-normal text-ivory sm:text-3xl">
                      {stay.title}
                    </h3>
                    <p className="mt-1 text-xs tracking-wide text-ivory/70">
                      {stay.subtitle}
                    </p>
                  </div>
                  <span
                    className={`mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-ivory bg-ivory text-forest"
                        : "border-ivory/25 text-ivory group-hover:border-ivory"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Format Details */}
          <div className="flex flex-col justify-between border border-ivory/15 bg-forest-deep/65 p-5 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/12 pb-5">
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-sage">
                  {activeStay.idealFor}
                </span>
                <span className="rounded-full border border-sage/35 px-3 py-1 text-[11px] tracking-wider text-sage">
                  {activeStay.duration}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-3xl text-ivory sm:text-4xl">
                {activeStay.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ivory/80">
                {activeStay.description}
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {activeStay.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 border-t border-ivory/12 pt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    onEnquirePreset?.({
                      planningFor: activeStay.defaultPlanningFor,
                      enquiryType: activeStay.defaultEnquiryType,
                      sourceLabel: activeStay.title,
                    })
                  }
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-cream sm:w-auto"
                >
                  <span>Enquire About Stay Availability</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(enquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-ivory/35 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Desk
                </a>

                <a
                  href={RETREAT_CONTACT.bhukumPhones[0].href}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-ivory/35 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:w-auto"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {RETREAT_CONTACT.bhukumPhones[0].display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
