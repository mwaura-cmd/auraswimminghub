"use client";

import Link from "next/link";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, ImagePlus, Pin, PlayCircle, Video } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { subscribeGalleryItems } from "@/lib/realtimedb";
import { GalleryItem } from "@/lib/types";

const PREVIEW_LIMIT = 10;

// ─── Skeleton ────────────────────────────────────────────────────────────────
function GallerySkeleton() {
  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_220px]">
      <div className="aspect-[4/3] animate-pulse rounded-2xl bg-teal-900/30 sm:aspect-[16/10]" />
      <div className="hidden lg:flex lg:flex-col lg:gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-[80px] animate-pulse rounded-xl bg-teal-900/20" />
        ))}
      </div>
    </div>
  );
}

// ─── Media content helper ─────────────────────────────────────────────────────
function MediaContent({ item, showPlayIcon = true }: { item: GalleryItem; showPlayIcon?: boolean }) {
  return (
    <>
      {item.mediaType === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.mediaUrl}
          alt={item.caption || "Gallery image"}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <video
          src={item.mediaUrl}
          className="absolute inset-0 h-full w-full object-cover"
          preload="metadata"
          muted
          playsInline
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      {item.mediaType === "video" && showPlayIcon && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <PlayCircle className="h-10 w-10 text-white/85 drop-shadow-lg" />
        </span>
      )}
    </>
  );
}

// ─── Desktop thumbnail sidebar ────────────────────────────────────────────────
function DesktopSidebar({
  items,
  activeIndex,
  onSelect,
}: {
  items: GalleryItem[];
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeIndex]);

  return (
    <div
      className="hidden max-h-[520px] flex-col gap-2 overflow-y-auto pr-0.5 lg:flex"
      style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(20,184,166,0.25) transparent" }}
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={item.id}
            ref={isActive ? activeRef : undefined}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Go to gallery item ${index + 1}`}
            className={`group relative flex-shrink-0 overflow-hidden rounded-xl border transition-all duration-200 ${
              isActive
                ? "border-teal-400/80 ring-1 ring-teal-400/40 ring-offset-1 ring-offset-black/80"
                : "border-white/10 hover:border-teal-400/40"
            }`}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <MediaContent item={item} showPlayIcon />
              {isActive && <div className="pointer-events-none absolute inset-0 bg-teal-400/10" />}
              {/* Caption peek on hover */}
              <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/75 px-2 py-1 text-[10px] text-teal-100 transition-transform duration-200 group-hover:translate-y-0">
                {item.caption || `Item ${index + 1}`}
              </div>
            </div>
            {isActive && <div className="absolute left-0 top-0 h-full w-[3px] rounded-r bg-teal-400" />}
          </button>
        );
      })}
    </div>
  );
}

// ─── Mobile horizontal thumbnail strip ────────────────────────────────────────
function MobileThumbnailStrip({
  items,
  activeIndex,
  onSelect,
}: {
  items: GalleryItem[];
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ inline: "center", behavior: "smooth" });
  }, [activeIndex]);

  return (
    <div className="flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden" style={{ scrollbarWidth: "none" }}>
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={item.id}
            ref={isActive ? activeRef : undefined}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Go to gallery item ${index + 1}`}
            style={{ width: 72, height: 54 }}
            className={`relative flex-shrink-0 overflow-hidden rounded-lg border transition-all duration-200 ${
              isActive ? "border-teal-400/90 ring-1 ring-teal-400/50" : "border-white/15 hover:border-teal-400/40"
            }`}
          >
            <MediaContent item={item} showPlayIcon={false} />
            {isActive && <div className="pointer-events-none absolute inset-0 bg-teal-400/15" />}
          </button>
        );
      })}
    </div>
  );
}

// ─── Dot indicators ────────────────────────────────────────────────────────────
function DotIndicators({
  count,
  activeIndex,
  onSelect,
}: {
  count: number;
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  if (count <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Jump to gallery item ${i + 1}`}
          className={`rounded-full transition-all duration-300 ${
            i === activeIndex ? "h-2.5 w-7 bg-teal-300" : "h-2 w-2 bg-white/25 hover:bg-white/45"
          }`}
        />
      ))}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export function HomeGalleryPreview() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribeGalleryItems(
      (nextItems) => {
        setItems(nextItems);
        setLoading(false);
      },
      (loadError) => {
        setError(loadError.message);
        setLoading(false);
      },
    );
    return () => unsubscribe();
  }, []);

  const previewItems = useMemo(() => items.slice(0, PREVIEW_LIMIT), [items]);

  const goToPrevious = useCallback(() => {
    if (previewItems.length <= 1) return;
    setActiveIndex((i) => (i <= 0 ? previewItems.length - 1 : i - 1));
  }, [previewItems.length]);

  const goToNext = useCallback(() => {
    if (previewItems.length <= 1) return;
    setActiveIndex((i) => (i >= previewItems.length - 1 ? 0 : i + 1));
  }, [previewItems.length]);

  const onSwipeEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const power = Math.abs(info.offset.x) * info.velocity.x;
      if (power < -12000) goToNext();
      else if (power > 12000) goToPrevious();
    },
    [goToNext, goToPrevious],
  );

  // Keyboard nav (only when lightbox is closed)
  useEffect(() => {
    if (previewId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious();
      else if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goToNext, goToPrevious, previewId]);

  useEffect(() => {
    if (activeIndex >= previewItems.length) setActiveIndex(0);
  }, [activeIndex, previewItems.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [previewItems.length]);

  useEffect(() => {
    if (!previewId) return;
    if (!previewItems.some((item) => item.id === previewId)) setPreviewId(null);
  }, [previewId, previewItems]);

  const activeItem = previewItems[activeIndex];

  return (
    <section className="section-shell mt-20">
      {/* Section header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-teal-300">Media</p>
          <h2 className="mt-1 text-3xl">Gallery</h2>
        </div>
        <Link href="/gallery" className="btn-secondary text-sm">
          View Full Gallery
        </Link>
      </div>

      {error && (
        <p className="mb-4 rounded-xl border border-rose-500/40 bg-rose-900/20 p-3 text-sm text-rose-200">
          Failed to load gallery preview.
        </p>
      )}

      {/* Main container */}
      <div className="overflow-hidden rounded-3xl border border-teal-500/20 bg-black/35 p-3 sm:p-4">
        {loading && <GallerySkeleton />}

        {!loading && previewItems.length === 0 && (
          <div className="rounded-2xl border border-teal-500/20 bg-black/40 p-6 text-center text-sm text-teal-100/70">
            No gallery media uploaded yet — check back soon!
          </div>
        )}

        {!loading && previewItems.length > 0 && activeItem && (
          /* Desktop: [featured | sidebar], Mobile: stacked (featured only here, strip below) */
          <div className="grid gap-3 lg:grid-cols-[1fr_220px]">

            {/* Featured media panel */}
            <div className="relative overflow-hidden rounded-2xl border border-teal-500/15 bg-black/60">

              {/* Arrow nav */}
              {previewItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goToPrevious}
                    className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-teal-500/40 bg-black/75 text-teal-100 backdrop-blur-sm transition hover:scale-105 hover:bg-teal-500/25"
                    aria-label="Previous gallery item"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-teal-500/40 bg-black/75 text-teal-100 backdrop-blur-sm transition hover:scale-105 hover:bg-teal-500/25"
                    aria-label="Next gallery item"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {/* Animated media */}
              <AnimatePresence mode="wait">
                <motion.button
                  key={activeItem.id}
                  type="button"
                  className="group relative block w-full overflow-hidden"
                  onClick={() => setPreviewId(activeItem.id)}
                  aria-label="Open media viewer"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.12}
                  onDragEnd={onSwipeEnd}
                >
                  {/* Taller on mobile (4:3), cinematic on desktop (16:9) */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] xl:aspect-[16/9]">
                    <MediaContent item={activeItem} showPlayIcon />

                    {/* Media type badge */}
                    <div className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-teal-100 backdrop-blur-sm">
                      {activeItem.mediaType === "image" ? <ImagePlus className="h-3.5 w-3.5" /> : <Video className="h-3.5 w-3.5" />}
                      <span className="uppercase tracking-widest">{activeItem.mediaType}</span>
                    </div>

                    {/* Pinned badge */}
                    {activeItem.pinned && (
                      <div className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-teal-400/85 px-2.5 py-1 text-[11px] font-semibold text-black">
                        <Pin className="h-3.5 w-3.5" />
                        <span>Pinned</span>
                      </div>
                    )}

                    {/* Caption slides up on hover */}
                    {activeItem.caption && (
                      <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full bg-gradient-to-t from-black/90 to-transparent px-5 pb-4 pt-8 text-sm font-medium text-teal-50 transition-transform duration-300 group-hover:translate-y-0">
                        {activeItem.caption}
                      </div>
                    )}

                    {/* "Open viewer" hint */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="rounded-full bg-black/60 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                        Open viewer
                      </span>
                    </div>
                  </div>
                </motion.button>
              </AnimatePresence>

              {/* Counter pill */}
              {previewItems.length > 1 && (
                <div className="absolute bottom-3 right-3 z-10 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-teal-100 backdrop-blur-sm">
                  {activeIndex + 1} / {previewItems.length}
                </div>
              )}
            </div>

            {/* Desktop thumbnail sidebar */}
            <DesktopSidebar
              items={previewItems}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
            />
          </div>
        )}
      </div>

      {/* Mobile-only: thumbnail strip + dots (below the main container) */}
      {!loading && previewItems.length > 1 && (
        <div className="mt-3 space-y-3 lg:hidden">
          <MobileThumbnailStrip
            items={previewItems}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
          <DotIndicators
            count={previewItems.length}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>
      )}

      <GalleryLightbox
        items={previewItems}
        activeId={previewId}
        onChangeActiveId={setPreviewId}
        onClose={() => setPreviewId(null)}
      />
    </section>
  );
}
