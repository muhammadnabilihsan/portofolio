import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { Locale } from '../i18n/ui';

interface NavLabels {
  about: string;
  capabilities: string;
  works: string;
  creative: string;
  cta: string;
  openMenu: string;
  closeMenu: string;
}

interface NavbarProps {
  lang: Locale;
  labels: NavLabels;
  homeHref: string;
  enHref: string;
  idHref: string;
  isHome?: boolean;
}

export default function Navbar({
  lang,
  labels,
  homeHref,
  enHref,
  idHref,
  isHome = true,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const prefix = isHome ? '' : homeHref;
  const navLinks = [
    { href: `${prefix}#about`, label: labels.about },
    { href: `${prefix}#capabilities`, label: labels.capabilities },
    { href: `${prefix}#works`, label: labels.works },
    { href: `${prefix}#creative`, label: labels.creative },
  ];
  const contactHref = `${prefix}#contact`;

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="relative z-30 w-full">
      <nav
        aria-label="Primary"
        className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6"
      >
        {/* Wordmark */}
        <a
          href={homeHref}
          className="font-display text-[1.45rem] font-semibold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#D6B472] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B472] rounded-sm"
        >
          Nabil<span className="text-[#D6B472]">.</span>
        </a>

        {/* Center Frosted Glass Pill (Desktop) */}
        <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 px-2 py-1.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/[0.08] hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Compact Language Toggle */}
          <div
            className="inline-flex items-center rounded-full bg-white/[0.05] border border-white/10 p-1 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <a
              href={enHref}
              lang="en"
              aria-current={lang === 'en' ? 'page' : undefined}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-[#D6B472] text-[#0B1120] font-semibold'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              EN
            </a>
            <a
              href={idHref}
              lang="id"
              aria-current={lang === 'id' ? 'page' : undefined}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'id'
                  ? 'bg-[#D6B472] text-[#0B1120] font-semibold'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              ID
            </a>
          </div>

          {/* Desktop Champagne Pill CTA */}
          <a
            href={contactHref}
            className="group hidden sm:inline-flex items-center gap-3 rounded-full bg-[#D6B472] hover:bg-[#E5C78C] text-[#0B1120] font-medium text-sm pl-5 pr-1.5 py-1.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472]"
          >
            <span>{labels.cta}</span>
            <span
              className="w-8 h-8 rounded-full bg-[#0B1120] text-[#F8F7F4] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 text-[#F8FAFC] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472]"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-[#0B1120]/80 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-[#0B1120] border-l border-white/10 p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <a
                  href={homeHref}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-xl font-semibold text-[#F8FAFC]"
                >
                  Nabil<span className="text-[#D6B472]">.</span>
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={labels.closeMenu}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-[#F8FAFC] hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="mt-6 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 font-display text-lg font-medium text-[#F8FAFC] hover:bg-white/[0.06] hover:text-[#D6B472] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#94A3B8]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                <span>LANGUAGE</span>
                <div className="inline-flex items-center rounded-full bg-white/[0.05] border border-white/10 p-1">
                  <a
                    href={enHref}
                    className={`rounded-full px-3 py-1 ${
                      lang === 'en' ? 'bg-[#D6B472] text-[#0B1120] font-semibold' : 'text-[#94A3B8]'
                    }`}
                  >
                    EN
                  </a>
                  <a
                    href={idHref}
                    className={`rounded-full px-3 py-1 ${
                      lang === 'id' ? 'bg-[#D6B472] text-[#0B1120] font-semibold' : 'text-[#94A3B8]'
                    }`}
                  >
                    ID
                  </a>
                </div>
              </div>

              <a
                href={contactHref}
                onClick={() => setMenuOpen(false)}
                className="group flex w-full items-center justify-between rounded-full bg-[#D6B472] hover:bg-[#E5C78C] text-[#0B1120] font-medium text-sm pl-5 pr-1.5 py-1.5 transition-all"
              >
                <span>{labels.cta}</span>
                <span className="w-8 h-8 rounded-full bg-[#0B1120] text-[#F8F7F4] inline-flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
