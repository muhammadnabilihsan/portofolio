import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import type { CreativeCategory, CreativeWorkItem } from '../data/creativeWorks';
import type { Locale } from '../i18n/ui';

type FilterTab = 'all' | CreativeCategory;

interface CreativeArchiveProps {
  lang: Locale;
  items: CreativeWorkItem[];
  filters: {
    all: string;
    graphic: string;
    video: string;
  };
  modalLabels: {
    category: string;
    role: string;
    tools: string;
    rationale: string;
    viewExternal: string;
    close: string;
    videoTag: string;
    graphicTag: string;
    hoverToPlay: string;
  };
}

interface GalleryCardProps {
  item: CreativeWorkItem;
  lang: Locale;
  onSelect: (triggerEl: HTMLButtonElement) => void;
}

function GalleryCard({ item, lang, onSelect }: GalleryCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoBroken, setVideoBroken] = useState(false);

  const handleMouseEnter = () => {
    if (item.category === 'video' && item.videoSrc && !videoBroken && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <button
      type="button"
      onClick={(e) => onSelect(e.currentTarget)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left transition-all duration-200 hover:border-zinc-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
    >
      {/* Artwork-First Consistent 4:3 Visual Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-100 bg-zinc-100">
        {item.category === 'video' && item.videoSrc && !videoBroken ? (
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={item.thumbnail}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoBroken(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <img
            src={item.thumbnail}
            alt={item.title[lang]}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}

        {/* Top-left Category Badge */}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-zinc-200/90 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 shadow-2xs">
          {item.category === 'video' && <Play className="h-2.5 w-2.5 fill-current" />}
          {item.badge[lang]}
        </span>

        {/* Subtle Preview Affordance on Hover */}
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200/90 bg-white/95 text-slate-700 opacity-0 shadow-2xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Clean Caption Area Below Visual */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="text-sm font-semibold leading-snug text-[#0F172A]">
            {item.title[lang]}
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-600 line-clamp-2">
            {item.contextSubtitle[lang]}
          </p>
        </div>

        <p className="mt-3 font-mono text-[10px] text-slate-400">
          {item.externalPlatform} · {item.year}
        </p>
      </div>
    </button>
  );
}

export default function CreativeArchive({
  lang,
  items,
  filters,
  modalLabels,
}: CreativeArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [modalVideoBroken, setModalVideoBroken] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter);

  const selectedIndex = filteredItems.findIndex((item) => item.id === selectedId);
  const selectedItem = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;
  const activeSlides =
    selectedItem?.slides && selectedItem.slides.length > 0
      ? selectedItem.slides
      : selectedItem
        ? [selectedItem.thumbnail]
        : [];
  const hasMultipleSlides = activeSlides.length > 1;

  const closeModal = () => {
    setSelectedId(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    setSlideIndex(0);
    setModalVideoBroken(false);
  }, [selectedId]);

  useEffect(() => {
    if (!selectedItem) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      } else if (event.key === 'ArrowRight') {
        if (hasMultipleSlides) {
          setSlideIndex((prev) => (prev + 1) % activeSlides.length);
        } else if (filteredItems.length > 1) {
          const nextIndex = (selectedIndex + 1) % filteredItems.length;
          setSelectedId(filteredItems[nextIndex].id);
        }
      } else if (event.key === 'ArrowLeft') {
        if (hasMultipleSlides) {
          setSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
        } else if (filteredItems.length > 1) {
          const prevIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
          setSelectedId(filteredItems[prevIndex].id);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, selectedIndex, filteredItems, hasMultipleSlides, activeSlides.length]);

  const tabOptions: { id: FilterTab; label: string }[] = [
    { id: 'all', label: filters.all },
    { id: 'graphic', label: filters.graphic },
    { id: 'video', label: filters.video },
  ];

  return (
    <div>
      {/* Minimal Segmented Filter Tabs */}
      <div
        role="tablist"
        aria-label="Creative archive categories"
        className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1"
      >
        {tabOptions.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
                isActive
                  ? 'bg-white text-[#0F172A] shadow-2xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Balanced 3-Column Consistent 4:3 Gallery Grid */}
      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <GalleryCard
            key={item.id}
            item={item}
            lang={lang}
            onSelect={(triggerEl) => {
              lastTriggerRef.current = triggerEl;
              setSelectedId(item.id);
            }}
          />
        ))}
      </div>

      {/* Interactive Lightbox Preview Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-slate-900/55 backdrop-blur-xs"
            onClick={closeModal}
          />

          <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-[#0F172A] shadow-2xl lg:grid-cols-12">
            {/* Accessible Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeModal}
              aria-label={modalLabels.close}
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 hover:text-[#0F172A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media Preview Column (Multi-Slide Carousel OR Video Loop / Poster Fallback) */}
            <div className="flex flex-col items-center justify-center border-b border-zinc-200 bg-[#FAFAFA] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="relative flex w-full max-w-[420px] max-h-[70vh] items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {selectedItem.category === 'video' &&
                selectedItem.videoSrc &&
                !modalVideoBroken ? (
                  <video
                    src={selectedItem.videoSrc}
                    poster={selectedItem.thumbnail}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setModalVideoBroken(true)}
                    className="max-h-[70vh] w-full object-contain"
                  />
                ) : (
                  <img
                    src={activeSlides[slideIndex] ?? selectedItem.thumbnail}
                    alt={`${selectedItem.title[lang]} — preview ${slideIndex + 1}`}
                    className="max-h-[70vh] w-auto max-w-full object-contain"
                  />
                )}

                {/* Multi-Slide Carousel Controls */}
                {hasMultipleSlides && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) => (prev - 1 + activeSlides.length) % activeSlides.length
                        )
                      }
                      aria-label="Previous slide"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-[#0F172A] shadow-sm hover:bg-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev + 1) % activeSlides.length)
                      }
                      aria-label="Next slide"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-[#0F172A] shadow-sm hover:bg-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Slide Dots when Multi-Slide Artwork is Available */}
              {hasMultipleSlides && (
                <div className="mt-3 flex items-center gap-2">
                  {activeSlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIndex ? 'w-5 bg-[#0F172A]' : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                  <span className="ml-1 font-mono text-[11px] text-slate-500">
                    {slideIndex + 1} / {activeSlides.length}
                  </span>
                </div>
              )}
            </div>

            {/* Details & External CTA Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                    {selectedItem.badge[lang]}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {selectedItem.externalPlatform} · {selectedItem.year}
                  </span>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-3 pr-8 text-xl font-bold leading-snug text-[#0F172A]"
                >
                  {selectedItem.title[lang]}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedItem.contextSubtitle[lang]}
                </p>

                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                    {modalLabels.role}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F172A]">
                    {selectedItem.role[lang]}
                  </p>
                </div>

                <div className="mt-4 border-t border-zinc-100 pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                    {modalLabels.rationale}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {selectedItem.rationale[lang]}
                  </p>
                </div>

                <div className="mt-4 border-t border-zinc-100 pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                    {modalLabels.tools}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedItem.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-zinc-200 bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href={selectedItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2.5 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                  >
                    <span>{modalLabels.viewExternal}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {filteredItems.length > 1 && (
                <div className="mt-7 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="font-mono text-xs text-slate-500">
                    {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const prevIndex =
                          (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
                        setSelectedId(filteredItems[prevIndex].id);
                      }}
                      aria-label="Previous project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 hover:text-[#0F172A] transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIndex = (selectedIndex + 1) % filteredItems.length;
                        setSelectedId(filteredItems[nextIndex].id);
                      }}
                      aria-label="Next project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 hover:text-[#0F172A] transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
