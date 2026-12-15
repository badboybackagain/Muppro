"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  HeartHandshake,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getGsap } from "@/lib/gsap";
import {
  EnquiryPreset,
  RETREAT_IMAGES,
  SENIOR_RETREAT_OFFERINGS,
} from "@/data/retreat";

interface SeniorWellnessSectionProps {
  onEnquirePreset: (preset: EnquiryPreset) => void;
}

export function SeniorWellnessSection({
  onEnquirePreset,
}: SeniorWellnessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".senior-reveal", {
          y: 34,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        gsap.fromTo(
          ".senior-image-clip",
          { clipPath: "inset(12% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".senior-image-clip",
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const ctaButtons = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
      <button
        type="button"
        onClick={() =>
          onEnquirePreset({
            enquiryType: "Family Wellness Retreat",
            sourceLabel: "Restorative Wellness — Plan Your Stay",
          })
        }
        className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-olive sm:w-auto"
      >
        <span>Plan Your Stay</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>

      <a
        href="#stay"
        onClick={(e) => {
          e.preventDefault();
          document
            .getElementById("stay")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-cream px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-sage/35 sm:w-auto"
      >
        <span>Explore Wellness Stays</span>
      </a>

      <button
        type="button"
        onClick={() =>
          onEnquirePreset({
            planningFor: "My Parents",
            enquiryType: "Senior Citizen Relaxation Stay",
            sourceLabel: "Restorative Wellness — Enquire Availability",
          })
        }
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-cream sm:w-auto"
      >
        <Phone className="h-3.5 w-3.5" />
        <span>Enquire About Availability</span>
      </button>
    </div>
  );

  return (
    <section
      id="senior-retreat"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-10 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Portrait + Respectful Note (second on mobile, first on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="senior-image-clip relative overflow-hidden bg-cream">
              <div className="relative aspect-[4/3] w-full sm:aspect-[4/5]">
                <Image
                  src={RETREAT_IMAGES.seniorParents.src}
                  alt={RETREAT_IMAGES.seniorParents.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-ivory">
                  <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
                    Unhurried Campus Lounges
                  </span>
                  <p className="mt-1 font-serif text-xl sm:text-2xl">
                    An independent, peaceful pause at your own pace
                  </p>
                </div>
              </div>
            </div>

            {/* Transparent Suitability Callout */}
            <div className="senior-reveal mt-5 border border-forest/15 bg-cream p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div className="space-y-1 text-sm leading-relaxed text-ink-secondary">
                  <p className="font-medium text-forest">
                    Guided by personal comfort &amp; consent
                  </p>
                  <p>
                    MUPPRA is a tranquil wellness and nature retreat—not a
                    nursing or assisted-living home. Stays are shaped
                    transparently around each guest&apos;s wishes and
                    independence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative + Verified Offerings + Lead CTA (first on mobile, second on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="senior-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>Restorative Wellness Stays</span>
            </div>

            <h2 className="senior-reveal mt-3 font-serif text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.3rem]">
              A Stay That Restores{" "}
              <span className="italic text-clay">Balance.</span>
            </h2>

            <div className="senior-reveal mt-5 space-y-3.5 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              <p>
                Take a meaningful break from everyday life in a peaceful
                environment surrounded by nature, Ayurvedic traditions and
                mindful living. Discover comfortable stays and wellness
                experiences suited to different generations—including calm
                short-term stays for senior citizens and family members seeking
                a quiet pause.
              </p>
            </div>

            {/* Verified Senior Stay Offerings Grid */}
            <div className="senior-reveal mt-6 grid grid-cols-2 gap-2.5 border-t border-ink/12 pt-6 sm:mt-7 sm:gap-3.5 sm:pt-7">
              {SENIOR_RETREAT_OFFERINGS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-start gap-2 border border-ink/10 bg-cream/75 p-3 sm:flex-row sm:gap-3 sm:p-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-ivory sm:h-6 sm:w-6">
                    <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-base font-medium leading-snug text-forest sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Conversion CTAs */}
            <div className="senior-reveal mt-8 hidden lg:block">
              {ctaButtons}
            </div>
          </div>

          {/* Mobile Conversion CTAs (after image) */}
          <div className="senior-reveal order-3 lg:hidden">{ctaButtons}</div>
        </div>
      </div>
    </section>
  );
}

