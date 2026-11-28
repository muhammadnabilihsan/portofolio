import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

export interface WorkIndexItem {
  slugId: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  techStack: string[];
  href: string;
}

interface WorksIndexProps {
  items: WorkIndexItem[];
  columns: {
    project: string;
    category: string;
    year: string;
    action: string;
  };
  readCaseStudyLabel: string;
  previewLabel: string;
}

export default function WorksIndex({
  items,
  columns,
  readCaseStudyLabel,
  previewLabel,
}: WorksIndexProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [expandedMobileSlug, setExpandedMobileSlug] = useState<string | null>(items[0]?.slugId ?? null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });

  const activeDesktopItem = items.find((item) => item.slugId === hoveredSlug) ?? null;

  return (
    <div
      className="relative"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointerPos({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }}
      onMouseLeave={() => setHoveredSlug(null)}
    >
      {/* Desktop Table Header */}
      <div className="hidden md:grid md:grid-cols-12 items-center border-b border-[#E6E2DA] pb-3.5 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
        <span className="col-span-6">{columns.project}</span>
        <span className="col-span-3">{columns.category}</span>
        <span className="col-span-2">{columns.year}</span>
        <span className="col-span-1 text-right">{columns.action}</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#E6E2DA] border-b border-[#E6E2DA]">
        {items.map((item) => {
          const isHovered = hoveredSlug === item.slugId;
          const isExpandedMobile = expandedMobileSlug === item.slugId;

          return (
            <div key={item.slugId} className="group">
              {/* Desktop Row */}
              <a
                href={item.href}
                onMouseEnter={() => setHoveredSlug(item.slugId)}
                onFocus={() => setHoveredSlug(item.slugId)}
                onBlur={() => setHoveredSlug(null)}
                className={`hidden md:grid md:grid-cols-12 items-center px-4 py-7 rounded-2xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472] ${
                  isHovered ? 'bg-white shadow-sm' : 'hover:bg-white hover:shadow-sm'
                }`}
              >
                <div className="col-span-6 pr-6">
                  <h3 className="font-display text-xl lg:text-2xl font-semibold tracking-[-0.02em] text-[#0F172A] transition-colors group-hover:text-[#0B1120]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] line-clamp-1">{item.summary}</p>
                </div>

                <div className="col-span-3 pr-4">
                  <span className="inline-flex items-center rounded-full border border-[#E6E2DA] bg-[#F8F7F4] px-3 py-1 font-mono text-xs text-[#334155]">
                    {item.category}
                  </span>
                </div>

                <div className="col-span-2 font-mono text-xs font-medium tracking-[0.08em] text-[#64748B]">
                  {item.year}
                </div>

                <div className="col-span-1 flex justify-end">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                      isHovered
                        ? 'border-[#0B1120] bg-[#0B1120] text-[#D6B472]'
                        : 'border-[#E6E2DA] bg-white text-[#0F172A]'
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>

              {/* Mobile / Tablet Expandable Row */}
              <div className="md:hidden py-5">
                <div className="flex items-start justify-between gap-3">
                  <a href={item.href} className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#64748B]">
                      <span>{item.category}</span>
                      <span>·</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#0F172A]">
                      {item.title}
                    </h3>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMobileSlug(isExpandedMobile ? null : item.slugId)
                    }
                    aria-expanded={isExpandedMobile}
                    aria-label={`${previewLabel}: ${item.title}`}
                    className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E2DA] bg-white text-[#0F172A]"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isExpandedMobile ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {isExpandedMobile && (
                  <div className="mt-4 rounded-2xl border border-[#E6E2DA] bg-white p-4 shadow-sm">
                    <div className="overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#0B1120] aspect-[16/10]">
                      <img
                        src={item.coverImage}
                        alt={item.coverAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[#F8F7F4] border border-[#E6E2DA] px-2.5 py-0.5 font-mono text-[11px] text-[#334155]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#0B1120] underline decoration-[#D6B472] decoration-2 underline-offset-4"
                    >
                      <span>{readCaseStudyLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Floating Hover Preview Card */}
      <div
        aria-hidden="true"
        className={`pointer-events-none hidden lg:block absolute z-30 w-[330px] rounded-2xl border border-white/15 bg-[#0B1120] p-3 text-[#F8FAFC] shadow-[0_24px_60px_rgba(11,17,32,0.32)] transition-opacity duration-200 ${
          activeDesktopItem ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${Math.min(Math.max(pointerPos.x + 28, 360), 820)}px`,
          top: `${Math.max(pointerPos.y - 125, -24)}px`,
          transition: 'opacity 180ms ease, left 120ms ease-out, top 120ms ease-out',
        }}
      >
        {activeDesktopItem && (
          <>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#131C31] aspect-[16/10]">
              <img
                src={activeDesktopItem.coverImage}
                alt={activeDesktopItem.coverAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-3 px-1 pb-1">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#D6B472]">
                <span>{activeDesktopItem.category}</span>
                <span>{activeDesktopItem.year}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeDesktopItem.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#131C31] border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
