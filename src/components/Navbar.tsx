"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, RETREAT_BRAND } from "@/data/retreat";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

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

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = id === "home" ? 0 : 82;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <>
      <header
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
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`relative py-1 text-[13px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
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
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em] ${
                scrolled
                  ? "bg-forest text-ivory hover:bg-olive"
                  : "border border-ivory/40 bg-ivory/15 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-forest"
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
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-forest text-ivory transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col justify-between px-7 pb-10 pt-28">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="group flex items-baseline justify-between border-b border-ivory/12 pb-3 font-serif text-3xl font-normal tracking-wide text-ivory/90 transition-colors hover:text-ivory"
              >
                <span>{item.label}</span>
                <span className="font-sans text-xs tracking-[0.2em] text-ivory/45">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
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
