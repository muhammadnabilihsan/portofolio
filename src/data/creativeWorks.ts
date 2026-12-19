import type { Locale } from '../i18n/ui';

/**
 * Creative & Video Gallery Data (Artwork-First + Lightbox Modal)
 *
 * HOW TO ADD NEW CROPPED ARTWORK SLIDES OR VIDEO CLIPS:
 * 1. Multi-image Design Carousel:
 *    - Drop cropped artwork files (recommended 4:3 or 4:5 WebP, <= 160 KB each) into:
 *      `public/images/creative/<project-id>-slide-1.webp`, `...-slide-2.webp`, etc.
 *    - Add their paths to the item's `slides` array below. The Lightbox will
 *      automatically activate prev/next slide controls and indicators.
 *
 * 2. Video / Motion Muted Loop Previews:
 *    - Drop short compressed H.264 `.mp4` or `.webm` clips (5–12s, muted, <= 3 MB) into:
 *      `public/videos/<project-id>.mp4`
 *    - Set `videoSrc: '/videos/<project-id>.mp4'` on the item below.
 *    - Until a video clip is added (or if a browser fails to load it), the card and
 *      Lightbox automatically display `thumbnail` cleanly as the poster fallback.
 */

export type CreativeCategory = 'graphic' | 'video';

export interface CreativeWorkItem {
  id: string;
  category: CreativeCategory;
  badge: Record<Locale, string>;
  year: string;
  /** Primary card visual & fallback poster image */
  thumbnail: string;
  /** Optional multi-slide artwork array for the Lightbox carousel (defaults to [thumbnail]) */
  slides?: string[];
  /** Optional muted loop preview clip (`.mp4` or `.webm`) for Video/Motion items */
  videoSrc?: string;
  /** External Instagram / TikTok profile or post link */
  externalUrl: string;
  externalPlatform: 'Instagram' | 'TikTok';
  tools: string[];
  title: Record<Locale, string>;
  /** Concise 1-line output/context subtitle shown on the card */
  contextSubtitle: Record<Locale, string>;
  /** Short role description shown inside the Lightbox modal */
  role: Record<Locale, string>;
  /** Short editorial overview shown inside the Lightbox modal */
  rationale: Record<Locale, string>;
}

export const creativeWorks: CreativeWorkItem[] = [
  {
    id: 'masjid-alkautsar-cltc',
    category: 'graphic',
    badge: {
      id: 'DESAIN',
      en: 'DESIGN',
    },
    year: '2026',
    thumbnail: '/images/creative/masjid-alkautsar-cltc.webp',
    slides: ['/images/creative/masjid-alkautsar-cltc.webp'],
    externalUrl: 'https://www.instagram.com/masjid_alkautsar_cltc/',
    externalPlatform: 'Instagram',
    tools: ['Canva', 'Adobe Photoshop'],
    title: {
      id: 'Masjid Al-Kautsar CLTC',
      en: 'Masjid Al-Kautsar CLTC',
    },
    contextSubtitle: {
      id: 'Seri poster & konten harian Ramadhan',
      en: 'Ramadan daily poster & social media series',
    },
    role: {
      id: 'Graphic Designer & Social Media Visual',
      en: 'Graphic Designer & Social Media Visuals',
    },
    rationale: {
      id: 'Merancang rangkaian poster kajian tematik, pengumuman khatib Idul Fitri, dan dokumentasi doorprize Ramadhan untuk Masjid Al-Kautsar CitraLand Tallasa City Makassar. Warna emas dan hijau dijaga tetap seragam agar seluruh publikasi harian langsung dikenali jamaah.',
      en: 'Designed thematic lecture posters, Eid announcements, and nightly Ramadan doorprize recaps for Masjid Al-Kautsar CitraLand Tallasa City Makassar. Consistent gold and emerald accents kept high-frequency daily posts instantly recognizable.',
    },
  },
  {
    id: 'jembatan-ilmu-motion',
    category: 'video',
    badge: {
      id: 'MOTION',
      en: 'MOTION',
    },
    year: '2026',
    thumbnail: '/images/creative/jembatan-ilmu-motion.webp',
    externalUrl: 'https://www.tiktok.com/@jembatanilmuku',
    externalPlatform: 'TikTok',
    tools: ['Remotion', 'Canva', 'CapCut'],
    title: {
      id: 'Jembatan Ilmu',
      en: 'Jembatan Ilmu',
    },
    contextSubtitle: {
      id: 'Video ringkasan buku harian dengan Remotion',
      en: 'Daily book summary videos with Remotion',
    },
    role: {
      id: 'Motion Template Developer & Content Designer',
      en: 'Motion Template Developer & Content Designer',
    },
    rationale: {
      id: 'Membangun template video edukasi harian bertema papan tulis untuk kanal "1 Hari, 1 Buku, 1 Bab" di TikTok. Struktur sampul dan tipografi yang konsisten mempercepat produksi konten harian sekaligus memperkuat identitas kanal.',
      en: 'Built a repeatable chalkboard-inspired video template for the daily "1 Day, 1 Book, 1 Chapter" TikTok series. Consistent framing and headline layouts speed up daily production while strengthening channel recall.',
    },
  },
  {
    id: 'tarekat-al-muhammadiyah',
    category: 'video',
    badge: {
      id: 'CAPCUT',
      en: 'CAPCUT',
    },
    year: '2026',
    thumbnail: '/images/creative/tarekat-al-muhammadiyah.webp',
    externalUrl: 'https://www.tiktok.com/@tarekatalmuhammadiyah.id',
    externalPlatform: 'TikTok',
    tools: ['CapCut', 'Canva'],
    title: {
      id: 'Tarekat Al-Muhammadiyah',
      en: 'Tarekat Al-Muhammadiyah',
    },
    contextSubtitle: {
      id: 'Editing video kajian vertikal untuk TikTok & Reels',
      en: 'Vertical lecture video editing for TikTok & Reels',
    },
    role: {
      id: 'Short-Form Video Editor (CapCut) & Cover Design',
      en: 'Short-Form Video Editor (CapCut) & Cover Design',
    },
    rationale: {
      id: 'Mengerjakan editing potongan video kajian "Ngaji Tasawuf" di CapCut lengkap dengan sistem sampul yang seragam untuk TikTok & Reels. Penempatan judul berkontras tinggi di area aman atas membantu penonton menangkap topik sejak detik pertama.',
      en: 'Edited vertical "Ngaji Tasawuf" lecture clips in CapCut paired with a unified cover system for TikTok & Reels. High-contrast titles positioned in the upper safe zone help viewers grasp each topic immediately.',
    },
  },
];
