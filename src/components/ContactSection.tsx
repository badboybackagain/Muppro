"use client";

import { useEffect, useRef } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Navigation,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGsap } from "@/lib/gsap";
import { RETREAT_CONTACT, buildWhatsAppUrl } from "@/data/retreat";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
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
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-ivory py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Verified Location & Contact Column */}
          <div className="lg:col-span-5">
            <p className="contact-reveal text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              Location &amp; Contact
            </p>
            <h2 className="contact-reveal mt-4 font-serif text-4xl font-normal leading-[1.1] text-forest sm:text-5xl">
              Easy to reach,{" "}
              <span className="italic text-clay">worlds apart.</span>
            </h2>
            <p className="contact-reveal mt-4 text-base leading-relaxed text-ink-secondary">
              Situated amidst a serene 25–27 acre green campus off Paud / Mulshi
              Road in Khatpewadi, Bhukum—around 20–30 minutes from Pune&apos;s
              Chandni Chowk. Speak with our hospitality desk to discuss room
              comfort, meals, or stay enquiries.
            </p>

            {/* Verified Details List */}
            <div className="contact-reveal mt-9 space-y-6 border-t border-ink/12 pt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                    Retreat Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {RETREAT_CONTACT.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                    Bhukum Campus Hospitality Desk
                  </h3>
                  <div className="mt-1.5 space-y-1 text-sm text-ink-secondary">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-xs font-medium text-ink-secondary">
                        Bhukum Desk:
                      </span>
                      {RETREAT_CONTACT.bhukumPhones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="whitespace-nowrap font-medium text-forest underline decoration-clay/40 underline-offset-4 transition-colors hover:text-clay"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span>Helpline &amp; WhatsApp:</span>
                      <a
                        href={RETREAT_CONTACT.helplinePhone.href}
                        className="whitespace-nowrap font-medium text-forest underline decoration-ink/25 underline-offset-4 hover:text-clay"
                      >
                        {RETREAT_CONTACT.helplinePhone.display}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                    Email
                  </h3>
                  <a
                    href={`mailto:${RETREAT_CONTACT.email}`}
                    className="mt-1 inline-block text-sm font-medium text-forest underline decoration-clay/40 underline-offset-4 transition-colors hover:text-clay"
                  >
                    {RETREAT_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                    Reaching Us
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    Head west along Paud–Mulshi Road past Bhugaon into Bhukum.
                    Turn off near the Bharat Petroleum Petrol Pump toward
                    Khatpewadi &amp; Pathyam Ayurvedic Restaurant.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="contact-reveal mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <a
                href={RETREAT_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-olive sm:w-auto"
              >
                <Navigation className="h-3.5 w-3.5" />
                Google Maps Directions
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-cream px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-sage/40 sm:w-auto"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Embedded Map Column */}
          <div className="contact-reveal lg:col-span-7">
            <div className="flex h-full min-h-[300px] flex-col overflow-hidden border border-ink/12 bg-cream sm:min-h-[460px]">
              <iframe
                title="MUPPRA Bhukum Nature Retreat Location Map"
                src={RETREAT_CONTACT.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full flex-1 border-0 grayscale-[25%] contrast-[0.95] sm:min-h-[420px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 bg-ivory px-5 py-3 text-xs text-ink-secondary">
                <span>
                  Khatpewadi, Bhukum · Off Mulshi Road, Pune 412115
                </span>
                <a
                  href={RETREAT_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-forest underline underline-offset-4 hover:text-clay"
                >
                  Open full map →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
