import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6"
      >
        {/* Wordmark */}
        <a
          href={homeHref}
          className="text-base font-bold tracking-tight text-[#0F172A] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F172A] rounded-sm"
        >
          M Nabil Ihsan
        </a>

        {/* Center Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F172A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher (ID default first) */}
          <div
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <a
              href={idHref}
              lang="id"
              aria-current={lang === 'id' ? 'page' : undefined}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                lang === 'id'
                  ? 'bg-white text-[#0F172A] font-semibold shadow-2xs'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              ID
            </a>
            <a
              href={enHref}
              lang="en"
              aria-current={lang === 'en' ? 'page' : undefined}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-white text-[#0F172A] font-semibold shadow-2xs'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              EN
            </a>
          </div>

          {/* Primary Contact Button (Desktop) */}
          <a
            href={contactHref}
            className="hidden sm:inline-flex items-center rounded-lg bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            {labels.cta}
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex md:hidden items-center justify-center h-9 w-9 rounded-lg border border-zinc-200 bg-white text-[#0F172A] hover:bg-zinc-50 transition-colors"
          >
            <Menu className="h-5 w-5" />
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
          className="fixed inset-0 z-50 md:hidden"
        >
          <div
            className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-white border-l border-zinc-200 p-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-zinc-200">
                <a
                  href={homeHref}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-bold text-[#0F172A]"
                >
                  M Nabil Ihsan
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={labels.closeMenu}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-slate-600 hover:bg-zinc-50 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-5 space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-zinc-100 hover:text-[#0F172A] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-5 border-t border-zinc-200">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>BAHASA</span>
                <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-0.5">
                  <a
                    href={idHref}
                    className={`rounded-md px-3 py-1 ${
                      lang === 'id' ? 'bg-white text-[#0F172A] font-semibold shadow-2xs' : 'text-slate-500'
                    }`}
                  >
                    ID
                  </a>
                  <a
                    href={enHref}
                    className={`rounded-md px-3 py-1 ${
                      lang === 'en' ? 'bg-white text-[#0F172A] font-semibold shadow-2xs' : 'text-slate-500'
                    }`}
                  >
                    EN
                  </a>
                </div>
              </div>

              <a
                href={contactHref}
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2.5 text-sm font-medium text-white transition-colors"
              >
                {labels.cta}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
