"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { Expand, Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { GALLERY_ITEMS, GalleryItem } from "@/data/retreat";

type CategoryFilter = "All" | GalleryItem["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Surroundings",
  "Stay",
  "Experiences",
  "Dining",
  "Videos",
];

function getFilteredSpan(
  category: CategoryFilter,
  item: GalleryItem,
  idx: number,
  total: number
): string {
  if (category === "All") {
    return item.spanClass;
  }
  if (category === "Surroundings" && total === 5) {
    if (idx === 0 || idx === 1) return "md:col-span-6 md:row-span-1";
    return "md:col-span-4 md:row-span-2";
  }
  if (category === "Stay" && total === 3) {
    if (idx === 0) return "md:col-span-6 md:row-span-2";
    return "md:col-span-3 md:row-span-2";
  }
  if (category === "Dining" && total === 2) {
    return idx === 0
      ? "md:col-span-8 md:row-span-2"
      : "md:col-span-4 md:row-span-2";
  }
  if (total === 4) {
    return "md:col-span-3 md:row-span-2";
  }
  if (total === 3) {
    return "md:col-span-4 md:row-span-2";
  }
  if (total === 2) {
    return "md:col-span-6 md:row-span-2";
  }
  return "md:col-span-4 md:row-span-2";
}

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [videoRetryKey, setVideoRetryKey] = useState(0);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setVideoError(false);
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setVideoError(false);
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setVideoError(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gallery-tile", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gallery-grid",
            start: "top 82%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="paper-grain relative scroll-mt-20 overflow-hidden bg-cream py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-clay">
              Campus &amp; Wellness Gallery
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-forest sm:text-5xl">
              Peaceful spaces across{" "}
              <span className="italic text-clay">cottages, Goshala &amp; halls.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap gap-1.5 sm:gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-all duration-300 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em] ${
                    isSelected
                      ? "bg-forest text-ivory"
                      : "border border-ink/15 bg-ivory/80 text-ink-secondary hover:border-forest hover:text-forest"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid — Zero Empty Gaps */}
        <div className="gallery-grid mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[235px] md:grid-cols-12 md:gap-5 lg:auto-rows-[265px]">
          {filteredItems.map((item, idx) => {
            const span = getFilteredSpan(
              activeCategory,
              item,
              idx,
              filteredItems.length
            );
            const mobileOddLast =
              filteredItems.length % 2 === 1 && idx === filteredItems.length - 1
                ? "sm:col-span-2"
                : "";
            const aspectMobile =
              item.aspect === "landscape"
                ? "aspect-[16/10] md:aspect-auto md:h-full"
                : "aspect-[3/4] md:aspect-auto md:h-full";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`gallery-tile group relative overflow-hidden bg-sage/25 text-left ${mobileOddLast} ${span} ${aspectMobile}`}
                aria-label={`Open ${item.title} in gallery viewer`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent opacity-80 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-ivory transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-sage">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/40 bg-forest-deep/40 backdrop-blur-sm">
                    {item.videoSrc ? (
                      <Play className="h-4 w-4 fill-current" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="mb-4 flex items-center justify-between text-ivory">
              <div className="text-xs uppercase tracking-[0.22em] text-sage">
                {activeLightboxItem.category} · {lightboxIndex + 1} /{" "}
                {filteredItems.length}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest"
                aria-label="Close image viewer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image or Compressed Campus Video Frame */}
            <div className="relative h-[62vh] w-full overflow-hidden bg-forest sm:h-[70vh]">
              {activeLightboxItem.videoSrc ? (
                videoError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center text-ivory">
                    <p className="font-serif text-2xl">
                      Unable to load this video right now.
                    </p>
                    <p className="max-w-md text-sm text-ivory/75">
                      Please check your connection or retry playback.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setVideoError(false);
                        setVideoRetryKey((k) => k + 1);
                      }}
                      className="rounded-full bg-ivory px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-cream"
                    >
                      Retry Video
                    </button>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    key={`${activeLightboxItem.videoSrc}-${videoRetryKey}`}
                    src={activeLightboxItem.videoSrc}
                    poster={activeLightboxItem.image}
                    preload="none"
                    controls
                    autoPlay
                    playsInline
                    onError={() => setVideoError(true)}
                    className="h-full w-full object-contain"
                  />
                )
              ) : (
                <Image
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                  priority
                />
              )}
            </div>

            {/* Caption + Controls */}
            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="text-ivory">
                <h3 className="font-serif text-2xl">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-ivory/75">
                  {activeLightboxItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={showPrev}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
