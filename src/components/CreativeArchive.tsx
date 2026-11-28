import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import type { CreativeCategory, CreativeItem } from '../data/creative';
import type { Locale } from '../i18n/ui';

type FilterTab = 'all' | CreativeCategory;

interface CreativeArchiveProps {
  lang: Locale;
  items: CreativeItem[];
  filters: {
    all: string;
    graphic: string;
    motion: string;
  };
  modalLabels: {
    category: string;
    tools: string;
    rationale: string;
    close: string;
    motionTag: string;
    graphicTag: string;
    hoverToPlay: string;
  };
}

interface GalleryCardProps {
  item: CreativeItem;
  lang: Locale;
  motionTag: string;
  graphicTag: string;
  onSelect: () => void;
}

function GalleryCard({ item, lang, motionTag, graphicTag, onSelect }: GalleryCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoBroken, setVideoBroken] = useState(false);

  const handleMouseEnter = () => {
    if (item.category === 'motion' && item.videoSrc && !videoBroken && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay or missing local file gracefully falls back to poster image
      });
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
      onClick={onSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className="gallery-card-glow group relative flex flex-col text-left aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#131C31] border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472]"
    >
      {/* Visual Surface */}
      <div className="relative h-full w-full overflow-hidden">
        {item.category === 'motion' && item.videoSrc && !videoBroken ? (
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={item.imageSrc}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoBroken(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={item.imageSrc}
            alt={item.title[lang]}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        {/* Top Badge Row */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1120]/80 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[#D6B472]">
            {item.category === 'motion' && <Play className="h-2.5 w-2.5 fill-current" />}
            {item.category === 'motion' ? motionTag : graphicTag}
          </span>
          <span className="rounded-full bg-[#0B1120]/75 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] text-[#CBD5E1]">
            {item.year}
          </span>
        </div>

        {/* Bottom Editorial Caption Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/85 to-transparent p-4 pt-12">
          <p className="font-mono text-[11px] text-[#94A3B8]">{item.subtitle[lang]}</p>
          <h3 className="mt-1 font-display text-base font-semibold leading-snug text-[#F8FAFC] group-hover:text-[#D6B472] transition-colors">
            {item.title[lang]}
          </h3>
        </div>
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
  const [modalVideoBroken, setModalVideoBroken] = useState(false);

  const filteredItems =
    activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter);

  const selectedIndex = filteredItems.findIndex((item) => item.id === selectedId);
  const selectedItem = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    setModalVideoBroken(false);
  }, [selectedId]);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
      } else if (event.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIndex = (selectedIndex + 1) % filteredItems.length;
        setSelectedId(filteredItems[nextIndex].id);
      } else if (event.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
        setSelectedId(filteredItems[prevIndex].id);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, selectedIndex, filteredItems]);

  const tabOptions: { id: FilterTab; label: string }[] = [
    { id: 'all', label: filters.all },
    { id: 'graphic', label: filters.graphic },
    { id: 'motion', label: filters.motion },
  ];

  return (
    <div>
      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Creative archive categories"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 p-1.5"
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
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472] ${
                isActive
                  ? 'bg-[#D6B472] text-[#0B1120]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 4-Column Portrait Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map((item) => (
          <GalleryCard
            key={item.id}
            item={item}
            lang={lang}
            motionTag={modalLabels.motionTag}
            graphicTag={modalLabels.graphicTag}
            onSelect={() => setSelectedId(item.id)}
          />
        ))}
      </div>

      {/* Dark Glass Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#0B1120]/85 backdrop-blur-md"
            onClick={() => setSelectedId(null)}
          />

          {/* Modal Card */}
          <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[24px] border border-white/15 bg-[#131C31]/95 text-[#F8FAFC] shadow-[0_32px_90px_rgba(0,0,0,0.65)] lg:grid-cols-12">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label={modalLabels.close}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1120]/80 border border-white/15 text-[#F8FAFC] hover:border-[#D6B472] hover:text-[#D6B472] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media Column */}
            <div className="relative flex items-center justify-center bg-[#0B1120] p-4 sm:p-6 lg:col-span-7">
              <div className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 aspect-[4/5] bg-[#131C31]">
                {selectedItem.category === 'motion' &&
                selectedItem.videoSrc &&
                !modalVideoBroken ? (
                  <video
                    src={selectedItem.videoSrc}
                    poster={selectedItem.imageSrc}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setModalVideoBroken(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={selectedItem.imageSrc}
                    alt={selectedItem.title[lang]}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            {/* Metadata & Rationale Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6B472]">
                  <span>
                    {selectedItem.category === 'motion'
                      ? filters.motion
                      : filters.graphic}
                  </span>
                  <span>·</span>
                  <span>{selectedItem.year}</span>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F8FAFC]"
                >
                  {selectedItem.title[lang]}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                  {selectedItem.subtitle[lang]}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                    {modalLabels.rationale}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {selectedItem.rationale[lang]}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                    {modalLabels.tools}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedItem.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/10 bg-[#0B1120] px-3 py-1 font-mono text-xs text-[#CBD5E1]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Next / Prev Controls */}
              {filteredItems.length > 1 && (
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-xs text-[#94A3B8]">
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
                      aria-label="Previous item"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B1120] text-[#F8FAFC] hover:border-[#D6B472] hover:text-[#D6B472] transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIndex = (selectedIndex + 1) % filteredItems.length;
                        setSelectedId(filteredItems[nextIndex].id);
                      }}
                      aria-label="Next item"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B1120] text-[#F8FAFC] hover:border-[#D6B472] hover:text-[#D6B472] transition-colors"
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
