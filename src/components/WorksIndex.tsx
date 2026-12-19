import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';

export interface WorkIndexItem {
  slugId: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  techStack: string[];
  impactBadge?: string;
  demoHref?: string;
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
  tryDemoLabel: string;
  previewLabel: string;
}

export default function WorksIndex({
  items,
  readCaseStudyLabel,
  tryDemoLabel,
}: WorksIndexProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.slugId}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-md"
        >
          {/* Direct Visible Cover Screenshot */}
          <a
            href={item.href}
            className="block aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            <img
              src={item.coverImage}
              alt={item.coverAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </a>

          {/* Clean Readable Card Body */}
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500">
                <span>{item.category}</span>
                <span>{item.year}</span>
              </div>

              {item.impactBadge && (
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>{item.impactBadge}</span>
                  </span>
                </div>
              )}

              <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.015em] text-[#0F172A]">
                <a
                  href={item.href}
                  className="hover:text-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] rounded-sm"
                >
                  {item.title}
                </a>
              </h3>

              <p className="mt-2.5 text-sm leading-6 text-slate-600">{item.summary}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[11px] text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
              <a
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] rounded-sm"
              >
                <span>{readCaseStudyLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
              </a>

              {item.demoHref && (
                <a
                  href={item.demoHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-[#FAFAFA] hover:border-slate-300 hover:bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{tryDemoLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
