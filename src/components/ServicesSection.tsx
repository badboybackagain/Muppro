"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  HeartPulse,
  Sparkles,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGsap } from "@/lib/gsap";
import {
  EnquiryPreset,
  SERVICE_CATEGORIES,
  WELLNESS_PACKAGES,
  WellnessPackagePoster,
  buildWhatsAppUrl,
} from "@/data/retreat";

interface ServicesSectionProps {
  onEnquirePreset: (preset: EnquiryPreset) => void;
}

const DESKTOP_VISIBLE_COUNT = 4;
const DESKTOP_MAX_INDEX = Math.max(
  0,
  WELLNESS_PACKAGES.length - DESKTOP_VISIBLE_COUNT
);

export function ServicesSection({ onEnquirePreset }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const activePanelRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabPillRef = useRef<HTMLSpanElement>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Desktop GSAP package carousel refs
  const desktopViewportRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const desktopProgressRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    dragDelta: 0,
    didDrag: false,
  });

  // Mobile native snap carousel refs
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const packagesRef = useRef<HTMLDivElement>(null);

  const [activeCategoryId, setActiveCategoryId] = useState(
    SERVICE_CATEGORIES[0].id
  );
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [activePoster, setActivePoster] =
    useState<WellnessPackagePoster | null>(null);

  // Track when section is in viewport & pause autoplay on hover/touch/modal
  const [packagesPaused, setPackagesPaused] = useState(false);
  const [inView, setInView] = useState(false);

  // Listen for Navbar dropdown service selections
  useEffect(() => {
    const onSelectService = (e: Event) => {
      const detail = (
        e as CustomEvent<{ categoryId?: string; targetId?: string }>
      ).detail;
      if (!detail) return;
      if (detail.categoryId) {
        setActiveCategoryId(detail.categoryId);
      }
      window.setTimeout(() => {
        const el = detail.targetId
          ? document.getElementById(detail.targetId)
          : sectionRef.current;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 92;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }, 90);
    };
    window.addEventListener("muppra:select-service", onSelectService);
    return () =>
      window.removeEventListener("muppra:select-service", onSelectService);
  }, []);

  // Track when packages carousel enters viewport so auto-scroll starts promptly
  useEffect(() => {
    const el = packagesRef.current;
    if (el && typeof IntersectionObserver !== "undefined") {
      const obs = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.15 }
      );
      obs.observe(el);
      return () => obs.disconnect();
    }
  }, []);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".services-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animated sliding tab indicator pill (batched in rAF to avoid forced reflow)
  useEffect(() => {
    const pill = tabPillRef.current;
    const list = tabListRef.current;
    const btn = tabButtonRefs.current[activeCategoryId];
    if (!pill || !list || !btn) return;

    const rafId = window.requestAnimationFrame(() => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const { gsap } = getGsap();

      const listRect = list.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const targetX = btnRect.left - listRect.left + list.scrollLeft;
      const targetY = btnRect.top - listRect.top;

      if (prefersReduced) {
        gsap.set(pill, {
          x: targetX,
          y: targetY,
          width: btnRect.width,
          height: btnRect.height,
          opacity: 1,
        });
        return;
      }

      gsap.to(pill, {
        x: targetX,
        y: targetY,
        width: btnRect.width,
        height: btnRect.height,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [activeCategoryId]);

  // Coordinated GSAP scroll-triggered image slide/clip reveal, parallax, and staggered text
  useEffect(() => {
    const panel = activePanelRef.current;
    if (!panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      const introImg = panel.querySelector(".service-intro-clip");
      const introText = panel.querySelector(".service-intro-text");

      if (introImg) {
        gsap.fromTo(
          introImg,
          { clipPath: "inset(12% 0% 0% 0%)", scale: 1.06 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: panel,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (introText) {
        gsap.fromTo(
          introText,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: panel,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      panel.querySelectorAll<HTMLElement>(".service-row").forEach((row, idx) => {
        const img = row.querySelector(".service-clip-reveal");
        const text = row.querySelector(".service-text-stagger");
        const fromX = idx % 2 === 1 ? 24 : -24;

        if (img) {
          gsap.fromTo(
            img,
            { clipPath: "inset(12% 0% 0% 0%)", x: fromX, scale: 1.05 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              x: 0,
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (text) {
          gsap.fromTo(
            text,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              delay: 0.08,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });

      if (window.innerWidth >= 1024) {
        panel.querySelectorAll<HTMLElement>(".service-parallax").forEach((el) => {
          gsap.fromTo(
            el,
            { y: -14 },
            {
              y: 14,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }

      ScrollTrigger.refresh();
    }, panel);

    return () => ctx.revert();
  }, [activeCategoryId]);

  // GSAP Desktop Horizontal Package Carousel Slide + Animated Progress Bar
  useEffect(() => {
    const track = desktopTrackRef.current;
    const viewport = desktopViewportRef.current;
    const progress = desktopProgressRef.current;
    if (!track || !viewport) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const stepPx = firstCard.offsetWidth + 20; // card width + gap-5 (20px)
    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const targetX = -Math.min(maxOffset, desktopIndex * stepPx);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const { gsap } = getGsap();

    if (prefersReduced) {
      gsap.set(track, { x: targetX });
    } else {
      gsap.to(track, {
        x: targetX,
        duration: 0.65,
        ease: "power3.out",
      });
    }

    if (progress) {
      const ratio =
        DESKTOP_MAX_INDEX > 0 ? (desktopIndex + 1) / (DESKTOP_MAX_INDEX + 1) : 1;
      gsap.to(progress, {
        scaleX: ratio,
        duration: prefersReduced ? 0 : 0.45,
        ease: "power2.out",
      });
    }
  }, [desktopIndex]);

  // Modal Escape lock
  useEffect(() => {
    if (!activePoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePoster(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePoster]);

  // Circular auto-scrolling for Wellness Packages (quick 0.9s start, then every 2.0s)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (packagesPaused || !inView || activePoster) return;

    const advance = () => {
      if (window.innerWidth >= 1024) {
        setDesktopIndex((prev) => (prev >= DESKTOP_MAX_INDEX ? 0 : prev + 1));
      } else {
        setMobileIndex((prev) => {
          const next = prev >= WELLNESS_PACKAGES.length - 1 ? 0 : prev + 1;
          const track = mobileTrackRef.current;
          if (track) {
            const card = track.children[next] as HTMLElement | undefined;
            if (card) {
              track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
            }
          }
          return next;
        });
      }
    };

    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      advance();
      intervalId = window.setInterval(advance, 2000);
    }, 900);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [packagesPaused, inView, activePoster]);

  // Desktop mouse drag-to-slide handlers
  const handleDesktopPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      dragDelta: 0,
      didDrag: false,
    };
  };

  const handleDesktopPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const delta = e.clientX - dragStateRef.current.startX;
    dragStateRef.current.dragDelta = delta;
    if (Math.abs(delta) > 8) {
      dragStateRef.current.didDrag = true;
    }
  };

  const handleDesktopPointerUp = () => {
    if (!dragStateRef.current.isDown) return;
    const { dragDelta } = dragStateRef.current;
    dragStateRef.current.isDown = false;

    if (dragDelta < -50) {
      setDesktopIndex((prev) => Math.min(DESKTOP_MAX_INDEX, prev + 1));
    } else if (dragDelta > 50) {
      setDesktopIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const handlePosterClick = (pkg: WellnessPackagePoster) => {
    if (dragStateRef.current.didDrag) {
      dragStateRef.current.didDrag = false;
      return;
    }
    setActivePoster(pkg);
  };

  const scrollMobileTo = (index: number) => {
    const clamped = Math.max(0, Math.min(WELLNESS_PACKAGES.length - 1, index));
    setMobileIndex(clamped);
    const track = mobileTrackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const approx = Math.round(track.scrollLeft / (firstCard.offsetWidth + 16));
    const clamped = Math.max(0, Math.min(WELLNESS_PACKAGES.length - 1, approx));
    if (clamped !== mobileIndex) {
      setMobileIndex(clamped);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-forest-deep py-14 text-ivory sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="services-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-sage">
              <HeartPulse className="h-3.5 w-3.5" />
              <span>Ayurvedic Healthcare &amp; Wellness</span>
            </div>
            <h2 className="services-reveal mt-2 font-serif text-3xl font-normal leading-[1.08] text-ivory sm:text-4xl lg:text-[2.85rem]">
              Services <span className="italic text-clay-light">We Provide.</span>
            </h2>
          </div>

          <p className="services-reveal max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
            Classical Kerala Panchakarma, physician-guided care protocols, and
            restorative wellness programmes—each tailored individually after
            consultation.
          </p>
        </div>

        {/* Interactive Category Tabs with Animated Sliding Indicator */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="MUPPRA Ayurvedic service categories"
          className="services-reveal relative mt-5 grid grid-cols-3 gap-1.5 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3"
        >
          <span
            ref={tabPillRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-ivory opacity-0"
          />
          {SERVICE_CATEGORIES.map((category, catIdx) => {
            const isSelected = category.id === activeCategoryId;
            const mobileLabel =
              catIdx === 0
                ? "Panchakarma"
                : catIdx === 1
                  ? "Chronic Care"
                  : "Wellness";
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabButtonRefs.current[category.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategoryId(category.id)}
                className={`relative z-10 inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full px-2 py-2 text-center text-[10px] font-medium uppercase tracking-[0.06em] transition-colors duration-300 sm:min-h-[44px] sm:justify-start sm:gap-2 sm:px-5 sm:text-xs sm:tracking-[0.14em] ${
                  isSelected
                    ? "text-forest"
                    : "border border-ivory/20 text-ivory/80 hover:border-ivory/50 hover:text-ivory"
                }`}
              >
                <span
                  className={`hidden font-serif text-sm italic sm:inline ${
                    isSelected ? "text-clay" : "text-sage"
                  }`}
                >
                  {category.code}.
                </span>
                <span className="sm:hidden">{mobileLabel}</span>
                <span className="hidden sm:inline">{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Category Panels (all categories remain crawlable in DOM for SEO) */}
        <div className="mt-6 sm:mt-7">
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <div
                key={category.id}
                id={`panel-${category.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${category.id}`}
                ref={isActive ? activePanelRef : undefined}
                className={isActive ? "block" : "sr-only"}
              >
                {/* Open Editorial Category Intro (Fits cleanly in one laptop frame) */}
                <div className="grid grid-cols-1 items-center gap-5 border-b border-ivory/15 pb-6 sm:gap-7 sm:pb-8 lg:grid-cols-12 lg:gap-10 lg:pb-8">
                  <div className="service-intro-clip relative hidden aspect-[16/9] w-full overflow-hidden bg-forest lg:col-span-5 lg:block">
                    <Image
                      src={category.featuredImage}
                      alt={category.featuredAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="service-intro-text lg:col-span-7">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
                      Category {category.code} · {category.services.length}{" "}
                      Offerings
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-normal leading-tight text-ivory sm:mt-2.5 sm:text-3xl lg:text-[2.15rem]">
                      {category.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ivory/80 sm:mt-3 sm:text-base">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Editorial Alternating Service Spreads */}
                <div className="divide-y divide-ivory/12">
                  {category.services.map((service, idx) => {
                    const imageRight = idx % 2 === 1;
                    const whatsappText = `Hello Team MUPPRA, I would like to enquire about "${service.name}" (${service.category}). Could you share consultation details, availability, and guidance?`;
                    return (
                      <article
                        key={service.id}
                        id={`service-${service.id}`}
                        className="service-row grid grid-cols-1 items-center gap-5 py-7 sm:gap-7 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
                      >
                        <div
                          className={`service-clip-reveal relative aspect-[16/10] w-full overflow-hidden bg-forest lg:col-span-5 ${
                            imageRight ? "lg:order-2" : "lg:order-1"
                          }`}
                        >
                          <div className="service-parallax relative h-full w-full will-change-transform">
                            <Image
                              src={service.image}
                              alt={service.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                            />
                          </div>
                        </div>

                        <div
                          className={`service-text-stagger lg:col-span-7 ${
                            imageRight ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-3">
                            <div className="flex items-baseline gap-2.5 sm:gap-3">
                              <span className="font-serif text-base italic text-sage/75 sm:text-lg">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <h4 className="font-serif text-2xl font-normal text-ivory sm:text-3xl">
                                {service.name}
                              </h4>
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-wide text-sage">
                              <Clock className="h-3.5 w-3.5 shrink-0" />
                              <span>{service.duration}</span>
                            </span>
                          </div>

                          <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-ivory/85 sm:mt-3.5 sm:text-base">
                            {service.description}
                          </p>

                          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sage">
                            <span className="font-medium text-ivory">
                              Purpose:
                            </span>{" "}
                            {service.purpose}
                          </p>

                          <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-2">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ivory/80 sm:text-sm"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-nowrap items-center gap-2.5 sm:mt-6 sm:flex-wrap sm:gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                onEnquirePreset({
                                  enquiryType: service.defaultEnquiryType,
                                  sourceLabel: `Service — ${service.name}`,
                                })
                              }
                              className="group inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-ivory px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:text-xs sm:tracking-[0.14em]"
                            >
                              <span className="sm:hidden">Enquire Now</span>
                              <span className="hidden sm:inline">
                                Enquire About This Service
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>

                            <a
                              href={buildWhatsAppUrl(whatsappText)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-ivory/35 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:min-h-[44px] sm:gap-2 sm:text-xs sm:tracking-[0.14em]"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= AYURVEDA WELLNESS PACKAGES HORIZONTAL CAROUSEL ================= */}
        <div
          id="services-packages"
          ref={packagesRef}
          onMouseEnter={() => setPackagesPaused(true)}
          onMouseLeave={() => setPackagesPaused(false)}
          onTouchStart={() => setPackagesPaused(true)}
          onTouchEnd={() => setPackagesPaused(false)}
          className="services-reveal mt-14 border-t border-ivory/15 pt-12"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-sage">
                <Sparkles className="h-3.5 w-3.5" />
                <span>1 to 3-Day Residential Options</span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-normal text-ivory sm:text-4xl">
                Discover Our{" "}
                <span className="italic text-clay-light">Wellness Packages</span>
              </h3>
            </div>

            {/* Desktop Arrow Controls + Counter */}
            <div className="hidden items-center gap-4 lg:flex">
              <span className="text-xs font-medium tracking-[0.18em] text-sage">
                {String(desktopIndex + 1).padStart(2, "0")} /{" "}
                {String(DESKTOP_MAX_INDEX + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDesktopIndex((prev) => Math.max(0, prev - 1))
                  }
                  disabled={desktopIndex === 0}
                  aria-label="Previous wellness packages"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDesktopIndex((prev) =>
                      Math.min(DESKTOP_MAX_INDEX, prev + 1)
                    )
                  }
                  disabled={desktopIndex >= DESKTOP_MAX_INDEX}
                  aria-label="Next wellness packages"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Carousel (>= 1024px): ~3.2 Large Posters Visible + GSAP Slide + Drag */}
          <div className="mt-8 hidden lg:block">
            <div
              ref={desktopViewportRef}
              onPointerDown={handleDesktopPointerDown}
              onPointerMove={handleDesktopPointerMove}
              onPointerUp={handleDesktopPointerUp}
              onPointerLeave={handleDesktopPointerUp}
              className="cursor-grab overflow-hidden active:cursor-grabbing select-none"
            >
              <div ref={desktopTrackRef} className="flex gap-5">
                {WELLNESS_PACKAGES.map((pkg) => (
                  <div key={pkg.id} className="w-[22.5%] shrink-0">
                    <button
                      type="button"
                      onClick={() => handlePosterClick(pkg)}
                      aria-label={`View ${pkg.title} (${pkg.occupancy}) package poster`}
                      className="group relative aspect-[2/3] w-full overflow-hidden bg-cream shadow-lg"
                    >
                      <Image
                        src={pkg.image}
                        alt={pkg.alt}
                        fill
                        sizes="23vw"
                        className="pointer-events-none object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep/85 text-ivory shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>

                    <div className="mt-3.5 space-y-1">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-sage">
                        {pkg.duration} · {pkg.occupancy}
                      </span>
                      <h4 className="font-serif text-xl text-ivory">
                        {pkg.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-ivory/75">
                        {pkg.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Animated Progress Track */}
            <div className="mt-6 flex items-center gap-4">
              <div className="h-[2px] flex-1 overflow-hidden bg-ivory/15">
                <div
                  ref={desktopProgressRef}
                  className="h-full w-full origin-left scale-x-0 bg-sage"
                />
              </div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">
                Drag or use arrows to browse
              </span>
            </div>
          </div>

          {/* Mobile & Tablet (< 1024px): Horizontal Swipeable Snap Carousel (1 Prominent + Next Peek) */}
          <div className="mt-7 lg:hidden">
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileScroll}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {WELLNESS_PACKAGES.map((pkg) => (
                <div
                  key={`${pkg.id}-mobile`}
                  className="w-[70%] shrink-0 snap-start sm:w-[40%]"
                >
                  <button
                    type="button"
                    onClick={() => setActivePoster(pkg)}
                    aria-label={`View ${pkg.title} (${pkg.occupancy}) package poster`}
                    className="group relative aspect-[2/3] w-full overflow-hidden bg-cream shadow-md"
                  >
                    <Image
                      src={pkg.image}
                      alt={pkg.alt}
                      fill
                      sizes="(max-width: 640px) 70vw, 40vw"
                      className="object-contain"
                    />
                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-forest-deep/85 text-ivory backdrop-blur-sm">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="mt-3 space-y-1">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.15em] text-sage">
                      {pkg.duration} · {pkg.occupancy}
                    </span>
                    <h4 className="font-serif text-lg leading-snug text-ivory">
                      {pkg.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-ivory/75">
                      {pkg.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Controls & Pagination Dots */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => scrollMobileTo(mobileIndex - 1)}
                disabled={mobileIndex === 0}
                aria-label="Previous package poster"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5">
                {WELLNESS_PACKAGES.map((pkg, idx) => (
                  <button
                    key={`${pkg.id}-dot`}
                    type="button"
                    onClick={() => scrollMobileTo(idx)}
                    aria-label={`View ${pkg.title} (${pkg.occupancy})`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      mobileIndex === idx
                        ? "w-6 bg-ivory"
                        : "w-2 bg-ivory/30 hover:bg-ivory/55"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollMobileTo(mobileIndex + 1)}
                disabled={mobileIndex >= WELLNESS_PACKAGES.length - 1}
                aria-label="Next package poster"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Package Poster Lightbox Modal */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePoster.title} — ${activePoster.occupancy}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActivePoster(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between text-ivory">
              <div className="text-xs uppercase tracking-[0.18em] text-sage">
                {activePoster.duration} · {activePoster.occupancy}
              </div>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close package poster"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[68vh] w-full bg-cream/5">
              <Image
                src={activePoster.image}
                alt={activePoster.alt}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="text-ivory">
                <h4 className="font-serif text-xl">{activePoster.title}</h4>
                <p className="text-xs text-ivory/75">{activePoster.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = activePoster;
                  setActivePoster(null);
                  onEnquirePreset({
                    enquiryType: "Ayurvedic Wellness Stay",
                    sourceLabel: `Package — ${chosen.title} (${chosen.occupancy})`,
                  });
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-cream"
              >
                <span>Enquire About Package</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
