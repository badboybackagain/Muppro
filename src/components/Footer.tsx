"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  NAV_ITEMS,
  RETREAT_BRAND,
  RETREAT_CONTACT,
  buildWhatsAppUrl,
} from "@/data/retreat";

export function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-ivory/10 bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-ivory/12 pb-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Summary — Compact Logo Only */}
          <div className="col-span-2 lg:col-span-4">
            <div className="inline-flex items-center justify-center rounded-xl bg-ivory px-3.5 py-2.5 shadow-sm">
              <Image
                src={RETREAT_BRAND.logo}
                alt="MUPPRA official logo"
                width={640}
                height={586}
                className="h-16 w-auto object-contain"
              />
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">
              A peaceful 25-acre Ayurvedic wellness and nature retreat in
              Khatpewadi, Bhukum—quiet stays, Pathyam dining, and mindful living
              near Pune.
            </p>

            {/* Verified Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={RETREAT_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MUPPRA on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-ivory hover:bg-ivory hover:text-forest"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={RETREAT_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MUPPRA on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-ivory hover:bg-ivory hover:text-forest"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
                </svg>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message MUPPRA on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-ivory hover:bg-ivory hover:text-forest"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Dining Shortcuts */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              Visit &amp; Dining
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              <li>
                <a
                  href="#senior-retreat"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#senior-retreat");
                  }}
                  className="transition-colors hover:text-ivory"
                >
                  Senior Wellness Stays
                </a>
              </li>
              <li>
                <a
                  href="#dining"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#dining");
                  }}
                  className="transition-colors hover:text-ivory"
                >
                  Pathyam Satvik Dining
                </a>
              </li>
              <li>
                <a
                  href="#plan-visit"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#plan-visit");
                  }}
                  className="transition-colors hover:text-ivory"
                >
                  Check Stay Availability
                </a>
              </li>
              <li>
                <a
                  href={RETREAT_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-ivory"
                >
                  Google Maps Directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-ivory"
                >
                  WhatsApp Enquiry
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Bhukum Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              Bhukum Campus
            </h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic leading-relaxed text-ivory/75">
              <p>{RETREAT_CONTACT.fullAddress}</p>
              <p>
                Bhukum Desk:{" "}
                <span className="inline-flex flex-wrap gap-x-2">
                  <a
                    href={RETREAT_CONTACT.bhukumPhones[0].href}
                    className="whitespace-nowrap text-ivory hover:underline"
                  >
                    {RETREAT_CONTACT.bhukumPhones[0].display}
                  </a>
                  <span>/</span>
                  <a
                    href={RETREAT_CONTACT.bhukumPhones[1].href}
                    className="whitespace-nowrap text-ivory hover:underline"
                  >
                    {RETREAT_CONTACT.bhukumPhones[1].display}
                  </a>
                </span>
              </p>
              <p>
                Helpline:{" "}
                <a
                  href={RETREAT_CONTACT.helplinePhone.href}
                  className="whitespace-nowrap text-ivory hover:underline"
                >
                  {RETREAT_CONTACT.helplinePhone.display}
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${RETREAT_CONTACT.email}`}
                  className="text-ivory hover:underline"
                >
                  {RETREAT_CONTACT.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Copyright & Credit */}
        <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MUPPRA Nature Retreat · Bhukum, Pune.
            All rights reserved.
          </p>
          <p className="sm:text-right">
            Designed &amp; developed by{" "}
            <a
              href="https://nirosha.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory/80 underline underline-offset-4 transition-colors hover:text-ivory"
            >
              Team Nirosha
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
