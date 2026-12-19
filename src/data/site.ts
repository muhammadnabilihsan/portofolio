import type { Locale } from '../i18n/ui';

/**
 * Single source of truth for the primary contact email.
 * Update this constant (e.g. to 'halo@nabilihsan.my.id') to propagate everywhere.
 */
export const CONTACT_EMAIL = 'nabilihsan070404@gmail.com';

const WHATSAPP_NUMBER = '6282238638607';

const WHATSAPP_PREFILL: Record<Locale, string> = {
  id: 'Halo Nabil, saya melihat portofolio Anda di nabilihsan.my.id dan ingin berdiskusi mengenai peluang kerja atau proyek.',
  en: 'Hi Nabil, I saw your portfolio at nabilihsan.my.id and would like to discuss a potential role or project.',
};

export function getWhatsAppUrl(lang: Locale): string {
  const message = encodeURIComponent(WHATSAPP_PREFILL[lang]);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export const siteConfig = {
  name: 'M Nabil Ihsan',
  wordmark: 'Nabil.',
  email: CONTACT_EMAIL,
  cvPath: '/cv/M-Nabil-Ihsan-CV.pdf',
  portraitPath: '/images/nabil-portrait.webp',
  siteUrl: 'https://nabilihsan.my.id',
  socials: {
    github: 'https://github.com/muhammadnabilihsan',
    linkedin: 'https://linkedin.com/in/muhammad-nabil-ihsan',
    email: `mailto:${CONTACT_EMAIL}`,
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
    telegram: 'https://t.me/muhammadnabilihsan',
    instagram: 'https://www.instagram.com/muhammad_nabilihsan/',
  },
  techStack: [
    'Laravel',
    'React',
    'TypeScript',
    'Astro',
    'Python',
    'FastAPI',
    'Tailwind CSS',
    'React Three Fiber',
    'PostgreSQL / SQLite',
    'Remotion',
    'Adobe Photoshop',
    'Canva',
    'CapCut',
  ],
} as const;
