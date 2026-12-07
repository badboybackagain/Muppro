"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import Image from "next/image";
import {
  Phone,
  ArrowUpRight,
  CalendarHeart,
  ChevronDown,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGsap } from "@/lib/gsap";
import {
  RETREAT_CONTACT,
  RETREAT_IMAGES,
  buildWhatsAppUrl,
} from "@/data/retreat";

const ENQUIRY_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ||
  "https://automate.nirosha.org/webhook/muppra";

const VISIT_PURPOSES = [
  "AC Cottage Weekend Stay",
  "Family Staycation & Pathyam Dining",
  "2–5 Day Preventive Rejuvenation",
  "Day Visit, Gaushala & Nature Walk",
  "Senior Citizen Peaceful Stay",
  "Other / Custom Visit",
];

export function PlanVisitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [guestsCount, setGuestsCount] = useState("");
  const [visitPurpose, setVisitPurpose] = useState(VISIT_PURPOSES[0]);
  const [customPurpose, setCustomPurpose] = useState("");
  const [preferredDates, setPreferredDates] = useState("");
  const [notes, setNotes] = useState("");
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".plan-reveal", {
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
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const resolvedPurpose =
    visitPurpose === "Other / Custom Visit" && customPurpose.trim()
      ? customPurpose.trim()
      : visitPurpose;

  const messageLines = [
    `Hello Team MUPPRA,${guestName.trim() ? ` my name is ${guestName.trim()}.` : ""}`,
    phone.trim() ? `Contact Number: ${phone.trim()}` : "",
    `Purpose of Visit: ${resolvedPurpose}`,
    guestsCount.trim() ? `Guests: ${guestsCount.trim()}` : "",
    preferredDates.trim() ? `Preferred Dates: ${preferredDates.trim()}` : "",
    notes.trim() ? `Notes: ${notes.trim()}` : "",
    "Could you please share cottage availability, meal inclusions, and stay details at your Bhukum campus?",
  ].filter(Boolean);

  const composedWhatsappMessage = messageLines.join("\n");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === "submitting") return;

    setSubmitState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: guestName.trim(),
          phone: phone.trim(),
          purpose: resolvedPurpose,
          guests: guestsCount.trim(),
          preferredDates: preferredDates.trim(),
          notes: notes.trim(),
          message: composedWhatsappMessage,
          source: "muppra-bhukum-website",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      setSubmitState("success");
      setGuestName("");
      setPhone("");
      setGuestsCount("");
      setCustomPurpose("");
      setPreferredDates("");
      setNotes("");
    } catch (err) {
      setSubmitState("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not reach the enquiry webhook."
      );
    }
  };

  return (
    <section
      id="plan-visit"
      ref={sectionRef}
      className="relative overflow-hidden bg-forest-deep py-16 text-ivory sm:py-28 lg:py-36"
    >
      {/* Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={RETREAT_IMAGES.hillsPanorama.src}
          alt={RETREAT_IMAGES.hillsPanorama.alt}
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/85 via-forest-deep/75 to-forest-deep" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 border border-ivory/15 bg-forest/90 p-5 backdrop-blur-md sm:gap-12 sm:p-10 lg:grid-cols-12 lg:p-14">
          {/* Left Conversion Copy */}
          <div className="min-w-0 lg:col-span-5">
            <div className="plan-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-sage">
              <CalendarHeart className="h-3.5 w-3.5" />
              <span>Plan Your Visit</span>
            </div>

            <h2 className="plan-reveal mt-3 font-serif text-3xl font-normal leading-[1.08] text-ivory sm:mt-4 sm:text-5xl">
              Step away this weekend.{" "}
              <span className="italic text-sage">Bhukum awaits.</span>
            </h2>

            <p className="plan-reveal mt-4 text-sm leading-relaxed text-ivory/80 sm:mt-5 sm:text-base">
              Please confirm directly with our Bhukum hospitality desk by phone
              or WhatsApp whether your room tariff includes daily Satvik meals
              and relaxation sessions. Please note this is a quiet,
              digital-detox campus with no loud parties, swimming pools, or
              alcohol.
            </p>

            <div className="plan-reveal mt-6 sm:mt-8">
              <a
                href={RETREAT_CONTACT.bhukumPhones[0].href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ivory/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Bhukum Desk
              </a>
            </div>
          </div>

          {/* Right Properly Structured Enquiry Form */}
          <div className="plan-reveal min-w-0 border border-ivory/15 bg-ivory p-5 text-ink sm:p-8 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-clay">
              Stay Enquiry Form
            </p>
            <h3 className="mt-1.5 font-serif text-2xl text-forest sm:mt-2 sm:text-3xl">
              Tailor your WhatsApp enquiry
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {/* Row 2: Purpose of Visit */}
              <div className="min-w-0">
                <label
                  htmlFor="enquiry-purpose"
                  className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                >
                  Purpose of Visit
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="enquiry-purpose"
                    name="purpose"
                    value={visitPurpose}
                    onChange={(e) => setVisitPurpose(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-ink/15 bg-cream py-2.5 pl-3.5 pr-10 text-base text-ink transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  >
                    {VISIT_PURPOSES.map((purpose) => (
                      <option key={purpose} value={purpose}>
                        {purpose}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                  />
                </div>
              </div>

              {visitPurpose === "Other / Custom Visit" && (
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-custom-purpose"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Specify Visit Type
                  </label>
                  <input
                    id="enquiry-custom-purpose"
                    name="customPurpose"
                    type="text"
                    value={customPurpose}
                    onChange={(e) => setCustomPurpose(e.target.value)}
                    placeholder="Describe what brings you to Bhukum"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>
              )}

              {/* Row 3: Guests & Preferred Dates */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-guests"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    No. of Guests
                  </label>
                  <input
                    id="enquiry-guests"
                    name="guests"
                    type="text"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    placeholder="e.g. 2 Adults, 1 Child"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-dates"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Preferred Dates
                  </label>
                  <input
                    id="enquiry-dates"
                    name="dates"
                    type="text"
                    value={preferredDates}
                    onChange={(e) => setPreferredDates(e.target.value)}
                    placeholder="e.g. Sat – Sun or dates"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {/* Row 4: Optional Notes */}
              <div className="min-w-0">
                <label
                  htmlFor="enquiry-notes"
                  className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary"
                >
                  Notes or Preferences (Optional)
                </label>
                <textarea
                  id="enquiry-notes"
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Cottage preference, Satvik meals, senior guest needs..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                />
              </div>

              {/* Submit via Webhook */}
              <div className="border-t border-ink/10 pt-5">
                {submitState === "success" && (
                  <div
                    role="status"
                    className="mb-4 flex items-start gap-2.5 rounded-xl border border-forest/20 bg-sage/35 px-4 py-3 text-xs leading-relaxed text-forest"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>
                      Thank you! Your stay enquiry has been sent to Team
                      MUPPRA. Our Bhukum desk will reach out shortly on
                      WhatsApp or phone.
                    </p>
                  </div>
                )}

                {submitState === "error" && (
                  <div
                    role="alert"
                    className="mb-4 rounded-xl border border-clay/30 bg-clay/10 px-4 py-3 text-xs leading-relaxed text-ink"
                  >
                    <p className="font-medium text-clay">
                      Could not send automatically ({errorMessage}).
                    </p>
                    <p className="mt-1 text-ink-secondary">
                      You can still send your filled enquiry directly via{" "}
                      <a
                        href={buildWhatsAppUrl(composedWhatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-forest underline underline-offset-4"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-olive disabled:cursor-not-allowed disabled:opacity-70 sm:px-6 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
                >
                  {submitState === "submitting" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin sm:h-4 sm:w-4" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                      <span className="sm:hidden">Enquire on WhatsApp</span>
                      <span className="hidden sm:inline">
                        Enquire About Your Stay on WhatsApp
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-[11px] text-ink-secondary">
                  Connects directly with Team MUPPRA on{" "}
                  <span className="whitespace-nowrap font-medium text-forest">
                    {RETREAT_CONTACT.helplinePhone.display}
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
