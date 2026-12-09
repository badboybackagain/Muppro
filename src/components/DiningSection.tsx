"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Utensils, Leaf } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { DINING_HIGHLIGHTS, RETREAT_IMAGES } from "@/data/retreat";

export function DiningSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".dining-reveal", {
          y: 34,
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
          ".dining-clip",
          { clipPath: "inset(12% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            stagger: 0.18,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".dining-gallery",
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="dining"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 items-end gap-10 border-b border-ink/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="dining-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              <Utensils className="h-3.5 w-3.5" />
              <span>Food &amp; Dining</span>
            </div>
            <h2 className="dining-reveal mt-4 font-serif text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.4rem]">
              Farm-to-table Satvik dining{" "}
              <span className="italic text-clay">at Pathyam.</span>
            </h2>
          </div>

          <p className="dining-reveal text-base leading-relaxed text-ink-secondary lg:col-span-5">
            On campus,{" "}
            <strong className="font-medium text-forest">
              Pathyam Ayurvedic Restaurant
            </strong>{" "}
            prepares light vegetarian meals with campus-grown organic produce
            and fresh A2 dairy for stay guests and visiting families. Please
            confirm meal inclusions with your tariff.
          </p>
        </div>

        {/* Visual Diptych */}
        <div className="dining-gallery mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="dining-clip group relative overflow-hidden bg-cream lg:col-span-7">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={RETREAT_IMAGES.diningSattvik.src}
                alt={RETREAT_IMAGES.diningSattvik.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-ink/10 bg-cream/70 px-5 py-3.5 text-xs text-ink-secondary">
              <span className="font-medium text-forest">
                Fresh Organic Thali &amp; A2 Buttermilk
              </span>
              <span className="hidden uppercase tracking-[0.18em] text-clay sm:inline">
                Farm-to-Table Satvik
              </span>
            </div>
          </div>

          <div className="dining-clip group relative overflow-hidden bg-cream lg:col-span-5">
            <div className="relative aspect-[4/4.3] w-full lg:h-[calc(100%-46px)] lg:aspect-auto">
              <Image
                src={RETREAT_IMAGES.diningGarden.src}
                alt={RETREAT_IMAGES.diningGarden.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-ink/10 bg-cream/70 px-5 py-3.5 text-xs text-ink-secondary">
              <span className="font-medium text-forest">
                Pathyam Dining Hall &amp; Hill Views
              </span>
              <span className="hidden uppercase tracking-[0.18em] text-clay sm:inline">
                Bhukum Campus
              </span>
            </div>
          </div>
        </div>

        {/* 4 Editorial Notes */}
        <div className="dining-reveal mt-10 grid grid-cols-1 gap-7 border-t border-ink/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {DINING_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="space-y-2.5">
              <div className="flex items-center gap-2 text-clay">
                <Leaf className="h-3.5 w-3.5" />
                <h3 className="font-serif text-xl font-medium text-forest">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
