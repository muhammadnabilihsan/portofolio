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
    video: string;
  };
  modalLabels: {
    category: string;
    tools: string;
    rationale: string;
    close: string;
    videoTag: string;
    graphicTag: string;
    hoverToPlay: string;
  };
}

interface GalleryCardProps {
  item: CreativeItem;
  lang: Locale;
  onSelect: () => void;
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
      onClick={onSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left transition-all duration-200 hover:border-zinc-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
    >
      {/* Clean Visual Preview */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-zinc-100 bg-zinc-100">
        {item.category === 'video' && item.videoSrc && !videoBroken ? (
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={item.imageSrc}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoBroken(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <img
            src={item.imageSrc}
            alt={item.title[lang]}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}

        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-zinc-200/80 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 shadow-2xs">
          {item.category === 'video' && <Play className="h-2.5 w-2.5 fill-current" />}
          {item.badge[lang]}
        </span>
      </div>

      {/* Separate Clean Caption Below Image (Never overlaps content) */}
      <div className="p-4">
        <h3 className="text-sm font-semibold leading-snug text-[#0F172A] line-clamp-2">
          {item.title[lang]}
        </h3>
        <p className="mt-1 text-xs text-slate-500 line-clamp-1">
          {item.subtitle[lang]}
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

      {/* 4-Column Clean Portrait Grid */}
      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map((item) => (
          <GalleryCard
            key={item.id}
            item={item}
            lang={lang}
            onSelect={() => setSelectedId(item.id)}
          />
        ))}
      </div>

      {/* Clean Light Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setSelectedId(null)}
          />

          <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-[#0F172A] shadow-2xl lg:grid-cols-12">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label={modalLabels.close}
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 hover:text-[#0F172A] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media Column */}
            <div className="flex items-center justify-center border-b lg:border-b-0 lg:border-r border-zinc-200 bg-[#FAFAFA] p-4 sm:p-6 lg:col-span-7">
              <div className="flex w-full max-w-[390px] max-h-[76vh] items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {selectedItem.category === 'video' &&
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
                    className="max-h-[76vh] w-full object-contain"
                  />
                ) : (
                  <img
                    src={selectedItem.imageSrc}
                    alt={selectedItem.title[lang]}
                    className="max-h-[76vh] w-auto max-w-full object-contain"
                  />
                )}
              </div>
            </div>

            {/* Metadata & Rationale Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <span>
                    {selectedItem.category === 'video'
                      ? filters.video
                      : filters.graphic}
                  </span>
                  <span>·</span>
                  <span>{selectedItem.year}</span>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-2.5 pr-8 text-xl font-bold leading-snug text-[#0F172A]"
                >
                  {selectedItem.title[lang]}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedItem.subtitle[lang]}
                </p>

                <div className="mt-6 border-t border-zinc-100 pt-5">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                    {modalLabels.rationale}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {selectedItem.rationale[lang]}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-100 pt-5">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                    {modalLabels.tools}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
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
              </div>

              {filteredItems.length > 1 && (
                <div className="mt-8 flex items-center justify-between border-t border-zinc-100 pt-4">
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
                      aria-label="Previous item"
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
                      aria-label="Next item"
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
