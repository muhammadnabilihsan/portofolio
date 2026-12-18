import { ui, type Locale, type UIDictionary } from './ui';

export const defaultLocale: Locale = 'id';
export const locales: Locale[] = ['id', 'en'];

export function getLangFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment === 'en') {
    return 'en';
  }
  return defaultLocale;
}

export function useTranslations(lang: Locale): UIDictionary {
  return ui[lang] ?? ui[defaultLocale];
}

export function getHomeUrl(lang: Locale): string {
  return lang === 'en' ? '/en/' : '/';
}

export function getWorkUrl(slug: string, lang: Locale): string {
  return lang === 'en' ? `/en/works/${slug}` : `/karya/${slug}`;
}

export function getAlternateUrl(pathname: string, targetLang: Locale): string {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  // Case study routes mapping: /karya/<slug> <-> /en/works/<slug>
  const idWorkMatch = cleanPath.match(/^\/karya\/([^/]+)$/);
  if (idWorkMatch) {
    const slug = idWorkMatch[1];
    return targetLang === 'en' ? `/en/works/${slug}` : `/karya/${slug}`;
  }

  const enWorkMatch = cleanPath.match(/^\/en\/works\/([^/]+)$/);
  if (enWorkMatch) {
    const slug = enWorkMatch[1];
    return targetLang === 'en' ? `/en/works/${slug}` : `/karya/${slug}`;
  }

  // Home route mapping
  if (cleanPath === '/' || cleanPath === '/en') {
    return targetLang === 'en' ? '/en/' : '/';
  }

  return targetLang === 'en' ? '/en/' : '/';
}
