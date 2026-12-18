import { ArrowUpRight } from 'lucide-react';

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

export default function WorksIndex({ items, readCaseStudyLabel }: WorksIndexProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {items.map((item) => (
        <a
          key={item.slugId}
          href={item.href}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
        >
          {/* Direct Visible Cover Screenshot */}
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
            <img
              src={item.coverImage}
              alt={item.coverAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          {/* Clean Readable Card Body */}
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500">
                <span>{item.category}</span>
                <span>{item.year}</span>
              </div>

              <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-[-0.015em] text-[#0F172A] group-hover:text-slate-700 transition-colors">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-6 text-slate-600">
                {item.summary}
              </p>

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

            <div className="mt-6 flex items-center gap-1.5 border-t border-zinc-100 pt-4 text-sm font-semibold text-[#0F172A]">
              <span>{readCaseStudyLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
