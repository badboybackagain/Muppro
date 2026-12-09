"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, HelpCircle, Phone } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { EnquiryPreset, FAQ_ITEMS, RETREAT_CONTACT } from "@/data/retreat";

interface FaqSectionProps {
  onEnquirePreset: (preset: EnquiryPreset) => void;
}

export function FaqSection({ onEnquirePreset }: FaqSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".faq-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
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

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-14 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Guidance & Conversion Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <div className="faq-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 className="faq-reveal mt-4 font-serif text-4xl font-normal leading-[1.08] text-forest sm:text-5xl">
              Thoughtful answers before{" "}
              <span className="italic text-clay">you plan a stay.</span>
            </h2>

            <p className="faq-reveal mt-5 text-base leading-relaxed text-ink-secondary">
              Clear answers to help you plan a restful family or wellness stay
              in Bhukum. Speak directly with our hospitality desk about room
              comfort, meals, and available sessions.
            </p>

            <div className="faq-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() =>
                  onEnquirePreset({
                    planningFor: "My Parents",
                    enquiryType: "Senior Citizen Relaxation Stay",
                    sourceLabel: "FAQ — Check Stay Availability",
                  })
                }
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-olive"
              >
                <span>Check Stay Availability</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={RETREAT_CONTACT.bhukumPhones[0].href}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-cream px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:border-forest hover:bg-sage/35"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Speak With Our Team</span>
              </a>
            </div>
          </div>

          {/* Right Accessible Accordion */}
          <div className="faq-reveal divide-y divide-ink/12 border-y border-ink/12 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const headingId = `${item.id}-button`;
              return (
                <div key={item.id} className="bg-ivory">
                  <h3>
                    <button
                      id={headingId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      <span className="flex items-baseline gap-3 sm:gap-4">
                        <span className="font-serif text-sm italic text-clay">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-xl font-medium leading-snug text-forest sm:text-2xl">
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-forest bg-forest text-ivory rotate-180"
                            : "border-ink/15 text-forest"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] pb-6 opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-7 text-[15px] leading-relaxed text-ink-secondary sm:pl-8 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
