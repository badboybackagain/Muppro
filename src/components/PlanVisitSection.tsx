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
  ENQUIRY_TYPE_OPTIONS,
  PLANNING_FOR_OPTIONS,
  RETREAT_CONTACT,
  RETREAT_IMAGES,
  STAY_DURATION_OPTIONS,
  buildWhatsAppUrl,
} from "@/data/retreat";

const ENQUIRY_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ||
  "https://automate.nirosha.org/webhook/muppra";

interface PlanVisitSectionProps {
  planningFor: string;
  enquiryType: string;
  onPlanningForChange: (value: string) => void;
  onEnquiryTypeChange: (value: string) => void;
}

export function PlanVisitSection({
  planningFor,
  enquiryType,
  onPlanningForChange,
  onEnquiryTypeChange,
}: PlanVisitSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [customPlanningFor, setCustomPlanningFor] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [stayDuration, setStayDuration] = useState<string>(
    STAY_DURATION_OPTIONS[1]
  );
  const [guestsCount, setGuestsCount] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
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

  const resolvedPlanningFor =
    planningFor === "Other" && customPlanningFor.trim()
      ? customPlanningFor.trim()
      : planningFor;

  const formattedArrivalDates = [arrivalDate.trim(), stayDuration]
    .filter(Boolean)
    .join(" · ");

  const messageLines = [
    `Hello Team MUPPRA,${guestName.trim() ? ` my name is ${guestName.trim()}.` : ""}`,
    phone.trim() ? `Mobile Number: ${phone.trim()}` : "",
    email.trim() ? `Email: ${email.trim()}` : "",
    `Planning Stay For: ${resolvedPlanningFor}`,
    `Type of Enquiry: ${enquiryType}`,
    arrivalDate.trim() ? `Preferred Arrival Date: ${arrivalDate.trim()}` : "",
    `Expected Stay Duration: ${stayDuration}`,
    guestsCount.trim() ? `Number of Guests: ${guestsCount.trim()}` : "",
    notes.trim() ? `Additional Requirements: ${notes.trim()}` : "",
    "Could you please share suitable cottage availability, meal inclusions, and available wellness sessions at your Bhukum campus?",
  ].filter(Boolean);

  const composedWhatsappMessage = messageLines.join("\n");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === "submitting") return;

    if (honeypot.trim() !== "") {
      setSubmitState("success");
      return;
    }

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
          email: email.trim(),
          planningFor: resolvedPlanningFor,
          enquiryType,
          purpose: `${enquiryType} (${resolvedPlanningFor})`,
          arrivalDate: arrivalDate.trim(),
          stayDuration,
          guests: guestsCount.trim(),
          preferredDates: formattedArrivalDates,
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
      setEmail("");
      setCustomPlanningFor("");
      setArrivalDate("");
      setGuestsCount("");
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
      className="relative scroll-mt-20 overflow-hidden bg-forest-deep py-14 text-ivory sm:py-16 lg:py-20"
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
        <div className="grid grid-cols-1 items-start gap-8 border border-ivory/15 bg-forest/90 p-5 backdrop-blur-md sm:gap-12 sm:p-10 lg:grid-cols-12 lg:p-14">
          {/* Left Conversion Copy */}
          <div className="min-w-0 lg:col-span-5">
            <div className="plan-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-sage">
              <CalendarHeart className="h-3.5 w-3.5" />
              <span>Plan Your Peaceful Stay</span>
            </div>

            <h2 className="plan-reveal mt-3 font-serif text-3xl font-normal leading-[1.08] text-ivory sm:mt-4 sm:text-5xl">
              Step into stillness.{" "}
              <span className="italic text-clay-light">
                Plan your wellness stay.
              </span>
            </h2>

            <p className="plan-reveal mt-4 text-base leading-relaxed text-ivory/85">
              Share your preferred dates and stay type so our Bhukum desk can
              confirm room availability, Pathyam meal inclusions, and available
              Ayurvedic wellness sessions.
            </p>

            <div className="plan-reveal mt-6 border-t border-ivory/12 pt-5 text-sm leading-relaxed text-ivory/75">
              <p>
                Prefer speaking directly before deciding? Call our hospitality
                desk on{" "}
                <a
                  href={RETREAT_CONTACT.bhukumPhones[0].href}
                  className="whitespace-nowrap font-medium text-ivory underline underline-offset-4"
                >
                  {RETREAT_CONTACT.bhukumPhones[0].display}
                </a>{" "}
                or{" "}
                <a
                  href={RETREAT_CONTACT.bhukumPhones[1].href}
                  className="whitespace-nowrap font-medium text-ivory underline underline-offset-4"
                >
                  {RETREAT_CONTACT.bhukumPhones[1].display}
                </a>
                .
              </p>
            </div>

            <div className="plan-reveal mt-6 sm:mt-7">
              <a
                href={RETREAT_CONTACT.bhukumPhones[0].href}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-ivory/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5" />
                Speak With Our Team
              </a>
            </div>
          </div>

          {/* Right Properly Structured Enquiry Form */}
          <div className="plan-reveal min-w-0 border border-ivory/15 bg-ivory p-5 text-ink sm:p-8 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-clay">
              Stay &amp; Wellness Enquiry
            </p>
            <h3 className="mt-1.5 font-serif text-2xl text-forest sm:mt-2 sm:text-3xl">
              Check Stay Availability
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Honeypot anti-spam trap (hidden from users & screen readers) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="enquiry-website">Leave this field empty</label>
                <input
                  id="enquiry-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Row 1: Full Name & Mobile Number */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Full Name <span className="text-clay">*</span>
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
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Mobile Number <span className="text-clay">*</span>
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

              {/* Row 2: Optional Email & Planning Stay For */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-email"
                    className="block whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    placeholder="name@example.com"
                    className="mt-1.5 h-[42px] w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-planning-for"
                    className="block whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Planning Stay For
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="enquiry-planning-for"
                      name="planningFor"
                      value={planningFor}
                      onChange={(e) => {
                        onPlanningForChange(e.target.value);
                        if (submitState !== "idle") setSubmitState("idle");
                      }}
                      className="h-[42px] w-full appearance-none rounded-xl border border-ink/15 bg-cream py-2 pl-3.5 pr-10 text-base text-ink transition-colors focus:border-forest focus:outline-none sm:text-sm"
                    >
                      {PLANNING_FOR_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                    />
                  </div>
                </div>
              </div>

              {planningFor === "Other" && (
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-custom-planning"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Please Specify Who Is Visiting
                  </label>
                  <input
                    id="enquiry-custom-planning"
                    name="customPlanningFor"
                    type="text"
                    value={customPlanningFor}
                    onChange={(e) => setCustomPlanningFor(e.target.value)}
                    placeholder="e.g. Elderly aunt and uncle, family elder group..."
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2.5 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>
              )}

              {/* Row 3: Type of Enquiry & Number of Guests */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-type"
                    className="block whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Type of Enquiry
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="enquiry-type"
                      name="enquiryType"
                      value={enquiryType}
                      onChange={(e) => {
                        onEnquiryTypeChange(e.target.value);
                        if (submitState !== "idle") setSubmitState("idle");
                      }}
                      className="h-[42px] w-full appearance-none rounded-xl border border-ink/15 bg-cream py-2 pl-3.5 pr-10 text-base text-ink transition-colors focus:border-forest focus:outline-none sm:text-sm"
                    >
                      {ENQUIRY_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-guests"
                    className="block whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Number of Guests
                  </label>
                  <input
                    id="enquiry-guests"
                    name="guests"
                    type="text"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    placeholder="e.g. 2 Adults"
                    className="mt-1.5 h-[42px] w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2 text-base text-ink placeholder:text-ink-secondary/55 transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {/* Row 4: Arrival Date & Expected Duration */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-arrival-date"
                    className="block whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Arrival Date
                  </label>
                  <input
                    id="enquiry-arrival-date"
                    name="arrivalDate"
                    type="date"
                    value={arrivalDate}
                    onChange={(e) => setArrivalDate(e.target.value)}
                    className="mt-1.5 h-[42px] w-full rounded-xl border border-ink/15 bg-cream px-3.5 py-2 text-base text-ink transition-colors focus:border-forest focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-duration"
                    className="block whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                  >
                    Expected Duration
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="enquiry-duration"
                      name="stayDuration"
                      value={stayDuration}
                      onChange={(e) => setStayDuration(e.target.value)}
                      className="h-[42px] w-full appearance-none rounded-xl border border-ink/15 bg-cream py-2 pl-3.5 pr-9 text-base text-ink transition-colors focus:border-forest focus:outline-none sm:text-sm"
                    >
                      {STAY_DURATION_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                    />
                  </div>
                </div>
              </div>

              {/* Row 5: Optional Additional Requirements */}
              <div className="min-w-0">
                <label
                  htmlFor="enquiry-notes"
                  className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary"
                >
                  Additional Requirements (Optional)
                </label>
                <textarea
                  id="enquiry-notes"
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Room proximity, Satvik meals, or Ayurvedic wellness interest (please avoid sharing sensitive medical details)"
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
                  className="group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-olive disabled:cursor-not-allowed disabled:opacity-70 sm:px-6 sm:py-4 sm:tracking-[0.18em]"
                >
                  {submitState === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span className="sm:hidden">Check Stay Availability</span>
                      <span className="hidden sm:inline">
                        Check Stay Availability on WhatsApp
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-ink-secondary">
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
