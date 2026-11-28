import { ui, type Locale, type UIDictionary } from './ui';

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'id'];

export function getLangFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment === 'id') {
    return 'id';
  }
  return defaultLocale;
}

export function useTranslations(lang: Locale): UIDictionary {
  return ui[lang] ?? ui[defaultLocale];
}

export function getHomeUrl(lang: Locale): string {
  return lang === 'id' ? '/id/' : '/';
}

export function getWorkUrl(slug: string, lang: Locale): string {
  return lang === 'id' ? `/id/karya/${slug}` : `/works/${slug}`;
}

export function getAlternateUrl(pathname: string, targetLang: Locale): string {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  // Case study routes mapping: /works/<slug> <-> /id/karya/<slug>
  const enWorkMatch = cleanPath.match(/^\/works\/([^/]+)$/);
  if (enWorkMatch) {
    const slug = enWorkMatch[1];
    return targetLang === 'id' ? `/id/karya/${slug}` : `/works/${slug}`;
  }

  const idWorkMatch = cleanPath.match(/^\/id\/karya\/([^/]+)$/);
  if (idWorkMatch) {
    const slug = idWorkMatch[1];
    return targetLang === 'id' ? `/id/karya/${slug}` : `/works/${slug}`;
  }

  // Home route mapping
  if (cleanPath === '/' || cleanPath === '/id') {
    return targetLang === 'id' ? '/id/' : '/';
  }

  return targetLang === 'id' ? '/id/' : '/';
}
