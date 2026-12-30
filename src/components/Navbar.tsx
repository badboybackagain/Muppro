"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, ArrowRight, ChevronDown } from "lucide-react";
import { NAV_ITEMS, RETREAT_BRAND, SERVICE_CATEGORIES } from "@/data/retreat";

interface DropdownServiceItem {
  num: string;
  title: string;
  subtitle: string;
  categoryId?: string;
  targetId: string;
}

const DROPDOWN_SERVICES: DropdownServiceItem[] = [
  {
    num: "01",
    title: "Panchakarma Treatments",
    subtitle: "Classical five-fold Shodhana purification",
    categoryId: "panchakarma-treatments",
    targetId: "service-panchakarma-treatments-core",
  },
  {
    num: "02",
    title: "14-Day Panchakarma Programme",
    subtitle: "Structured 14-day & 21–35 day options",
    categoryId: "panchakarma-treatments",
    targetId: "service-14-day-panchakarma",
  },
  {
    num: "03",
    title: "Full Body Rejuvenation",
    subtitle: "Abhyangam herbal oil & steam sessions",
    categoryId: "panchakarma-treatments",
    targetId: "service-full-body-rejuvenation-a",
  },
  {
    num: "04",
    title: "Detoxification & Body Cleansing",
    subtitle: "Snehanam, Swedanam & Shodhana care",
    categoryId: "panchakarma-treatments",
    targetId: "service-detoxification-cleansing",
  },
  {
    num: "05",
    title: "Specialised Ayurvedic Therapies",
    subtitle: "Shirodhara & Patra Pottali massage",
    categoryId: "panchakarma-treatments",
    targetId: "service-specialised-ayurvedic-therapies",
  },
  {
    num: "06",
    title: "Psoriasis Treatment Protocol",
    subtitle: "Herbal care after physician consultation",
    categoryId: "chronic-disease-management",
    targetId: "service-psoriasis-protocol",
  },
  {
    num: "07",
    title: "Chronic Skin Disease Management",
    subtitle: "Natural herbal remedies & eczema care",
    categoryId: "chronic-disease-management",
    targetId: "service-chronic-skin-management",
  },
  {
    num: "08",
    title: "Disc Correction Protocol",
    subtitle: "Kati Vasti, Abhyanga & Basti back care",
    categoryId: "chronic-disease-management",
    targetId: "service-disc-correction-protocol",
  },
  {
    num: "09",
    title: "Musculoskeletal Disorder Care",
    subtitle: "Arthritis, spondylitis & joint comfort",
    categoryId: "chronic-disease-management",
    targetId: "service-chronic-musculoskeletal",
  },
  {
    num: "10",
    title: "Specialised Treatment Protocols",
    subtitle: "Prakruti-based Shaman & Shodhan care",
    categoryId: "chronic-disease-management",
    targetId: "service-specialised-treatment-protocols",
  },
  {
    num: "11",
    title: "Rasayana & Rejuvenation",
    subtitle: "Tissue nourishment & vitality care",
    categoryId: "rejuvenation-wellness",
    targetId: "service-rasayana-therapies",
  },
  {
    num: "12",
    title: "Stress Management & Relaxation",
    subtitle: "Shirodhara, Tailadhara & quiet gardens",
    categoryId: "rejuvenation-wellness",
    targetId: "service-stress-management-relaxation",
  },
  {
    num: "13",
    title: "Preventive Healthcare Programmes",
    subtitle: "Yoga, meditation & balanced Pathyam",
    categoryId: "rejuvenation-wellness",
    targetId: "service-preventive-healthcare-programmes",
  },
  {
    num: "14",
    title: "1 to 3-Day Wellness Packages",
    subtitle: "Residential room, meals & therapy plans",
    targetId: "services-packages",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const closeTimerRef = useRef<number | null>(null);
  const menuWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (reachedBottom) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const activationY = Math.min(240, window.innerHeight * 0.35);
      let currentId = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= activationY) {
          currentId = item.id;
        }
      }
      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        menuWrapperRef.current &&
        !menuWrapperRef.current.contains(e.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const openServicesMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesMenuOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 140);
  };

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = id === "home" ? 0 : 82;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const handleSelectServiceItem = (
    categoryId: string | undefined,
    targetId: string
  ) => {
    setServicesMenuOpen(false);
    setMobileOpen(false);
    window.dispatchEvent(
      new CustomEvent("muppra:select-service", {
        detail: { categoryId, targetId },
      })
    );
  };

  return (
    <>
      <header
        ref={menuWrapperRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-ink/10 bg-ivory/95 py-3 shadow-[0_8px_32px_rgba(22,42,31,0.06)] backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-forest-deep/65 via-forest-deep/25 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Lockup — Logo Only */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className={`group inline-flex shrink-0 items-center justify-center transition-all duration-500 ${
              scrolled
                ? "rounded-none bg-transparent p-0 shadow-none ring-0"
                : "rounded-xl bg-ivory/95 px-2 py-1 shadow-[0_8px_24px_rgba(11,33,21,0.22)] ring-1 ring-ivory/50 backdrop-blur-sm sm:px-2.5 sm:py-1.5"
            }`}
            aria-label="MUPPRA Nature Retreat Home"
          >
            <Image
              src={RETREAT_BRAND.logo}
              alt="MUPPRA official logo"
              width={640}
              height={586}
              className="h-11 w-auto object-contain sm:h-14"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              const isServices = item.id === "services";

              if (isServices) {
                return (
                  <div
                    key={item.id}
                    onMouseEnter={openServicesMenu}
                    onMouseLeave={scheduleCloseServicesMenu}
                    className="relative"
                  >
                    <button
                      type="button"
                      aria-expanded={servicesMenuOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap py-1 text-[12px] font-medium uppercase tracking-[0.13em] transition-colors duration-300 xl:text-[13px] xl:tracking-[0.15em] ${
                        scrolled
                          ? isActive || servicesMenuOpen
                            ? "text-forest"
                            : "text-ink-secondary hover:text-forest"
                          : isActive || servicesMenuOpen
                            ? "text-ivory"
                            : "text-ivory/80 hover:text-ivory"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          servicesMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300 ${
                          scrolled ? "bg-clay" : "bg-ivory"
                        } ${isActive || servicesMenuOpen ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`relative whitespace-nowrap py-1 text-[12px] font-medium uppercase tracking-[0.13em] transition-colors duration-300 xl:text-[13px] xl:tracking-[0.15em] ${
                    scrolled
                      ? isActive
                        ? "text-forest"
                        : "text-ink-secondary hover:text-forest"
                      : isActive
                        ? "text-ivory"
                        : "text-ivory/80 hover:text-ivory"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300 ${
                      scrolled ? "bg-clay" : "bg-ivory"
                    } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* CTA (Mobile + Desktop) + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#plan-visit"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#plan-visit");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em] ${
                scrolled
                  ? "bg-forest text-ivory hover:bg-olive"
                  : "bg-ivory text-forest shadow-[0_6px_20px_rgba(11,33,21,0.25)] hover:bg-cream"
              }`}
            >
              <span className="sm:hidden">Enquire</span>
              <span className="hidden sm:inline">Plan Your Stay</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10 lg:hidden ${
                scrolled
                  ? "border-ink/15 text-forest hover:bg-cream"
                  : "border-ivory/35 text-ivory hover:bg-ivory/15"
              }`}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Services Mega-Dropdown */}
        <div
          onMouseEnter={openServicesMenu}
          onMouseLeave={scheduleCloseServicesMenu}
          className={`absolute inset-x-0 top-full hidden pt-2 transition-all duration-200 ${
            servicesMenuOpen
              ? "lg:block pointer-events-auto visible translate-y-0 opacity-100"
              : "lg:hidden pointer-events-none invisible -translate-y-2 opacity-0"
          }`}
          aria-hidden={!servicesMenuOpen}
          inert={!servicesMenuOpen}
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-ink/10 bg-ivory shadow-[0_24px_64px_rgba(11,33,21,0.28)]">
              {/* Left Dark Featured Panel */}
              <div className="col-span-4 flex flex-col justify-between bg-forest-deep p-5 text-ivory">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-clay-light">
                    Ayurvedic Services
                  </span>
                  <h3 className="mt-2.5 text-xl font-normal leading-snug text-ivory">
                    Authentic Ayurveda{" "}
                    <span className="block italic text-clay-light">
                      for healing &amp; renewal.
                    </span>
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection("#services")}
                    className="inline-flex items-center gap-2 rounded-full border border-ivory/35 bg-ivory/10 px-4 py-2 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-ivory hover:text-forest"
                  >
                    <span>Services overview</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectServiceItem(undefined, "services-packages")
                      }
                      className="text-xs font-medium text-ivory/75 transition-colors hover:text-clay-light"
                    >
                      Wellness Packages →
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Numbered 2-Column Services Grid */}
              <div className="col-span-8 grid grid-cols-2 gap-1.5 bg-ivory p-4">
                {DROPDOWN_SERVICES.map((svc) => (
                  <button
                    key={svc.num}
                    type="button"
                    onClick={() =>
                      handleSelectServiceItem(svc.categoryId, svc.targetId)
                    }
                    className="group flex items-center gap-2.5 rounded-xl border border-transparent px-2.5 py-1.5 text-left transition-all duration-200 hover:border-ink/10 hover:bg-cream/80"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-ink/12 bg-cream/70 text-[10px] font-semibold text-forest transition-colors group-hover:border-clay/30 group-hover:text-clay">
                      {svc.num}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-forest transition-colors group-hover:text-clay">
                        {svc.title}
                      </p>
                      <p className="truncate text-[10.5px] text-ink-secondary">
                        {svc.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-40 overflow-y-auto bg-forest text-ivory transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="flex min-h-full flex-col justify-between px-7 pb-10 pt-28">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item, idx) => {
              if (item.id === "services") {
                return (
                  <div key={item.id} className="border-b border-ivory/12 pb-3">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className="flex w-full items-baseline justify-between text-left text-2xl font-normal tracking-wide text-ivory/90 transition-colors hover:text-ivory"
                    >
                      <span>{item.label}</span>
                      <span className="flex items-center gap-2 text-xs tracking-[0.2em] text-ivory/55">
                        <span>0{idx + 1}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-3 flex flex-col gap-2 pl-2">
                        {SERVICE_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() =>
                              handleSelectServiceItem(cat.id, "services")
                            }
                            className="flex items-center justify-between rounded-lg bg-ivory/8 px-3 py-2 text-left text-xs font-medium text-ivory/90 hover:bg-ivory/15"
                          >
                            <span>
                              {cat.code}. {cat.title}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-clay-light" />
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectServiceItem(
                              undefined,
                              "services-packages"
                            )
                          }
                          className="flex items-center justify-between rounded-lg bg-ivory/8 px-3 py-2 text-left text-xs font-medium text-clay-light hover:bg-ivory/15"
                        >
                          <span>1 to 3-Day Wellness Packages</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="group flex items-baseline justify-between border-b border-ivory/12 pb-3 text-2xl font-normal tracking-wide text-ivory/90 transition-colors hover:text-ivory"
                >
                  <span>{item.label}</span>
                  <span className="text-xs tracking-[0.2em] text-ivory/45">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-8 space-y-4">
            <a
              href="#plan-visit"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#plan-visit");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-forest"
            >
              Plan Your Stay
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-center text-xs tracking-wider text-ivory/65">
              {RETREAT_BRAND.locationLabel}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
