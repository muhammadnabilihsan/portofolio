import type { Locale } from '../i18n/ui';

export type CreativeCategory = 'graphic' | 'video';

export interface CreativeItem {
  id: string;
  category: CreativeCategory;
  badge: Record<Locale, string>;
  year: string;
  imageSrc: string;
  videoSrc?: string;
  tools: string[];
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  rationale: Record<Locale, string>;
}

export const creativeItems: CreativeItem[] = [
  {
    id: 'masjid-alkautsar-cltc',
    category: 'graphic',
    badge: {
      id: 'DESAIN',
      en: 'DESIGN',
    },
    year: '2026',
    imageSrc: '/images/creative/masjid-alkautsar-cltc.webp',
    tools: ['Canva', 'Adobe Photoshop'],
    title: {
      id: 'Masjid Al-Kautsar CLTC — Desain Konten Ramadhan',
      en: 'Masjid Al-Kautsar CLTC — Ramadan Social Design',
    },
    subtitle: {
      id: '@masjid_alkautsar_cltc · Instagram',
      en: '@masjid_alkautsar_cltc · Instagram',
    },
    rationale: {
      id: 'Mengerjakan desain poster kajian, pengumuman khatib Idul Fitri, dan dokumentasi doorprize Ramadhan untuk Masjid Al-Kautsar CitraLand Tallasa City Makassar. Warna emas dan hijau dijaga tetap seragam supaya setiap postingan mudah dikenali jamaah di feed Instagram.',
      en: 'Designed event flyers, Eid announcements, and Ramadan doorprize recaps for Masjid Al-Kautsar CitraLand Tallasa City Makassar. Consistent gold and green accents kept daily posts easy to recognize across the Instagram feed.',
    },
  },
  {
    id: 'arditammar-editorial',
    category: 'graphic',
    badge: {
      id: 'DESAIN',
      en: 'DESIGN',
    },
    year: '2026',
    imageSrc: '/images/creative/arditammar-editorial.webp',
    tools: ['Canva', 'Adobe Photoshop'],
    title: {
      id: 'Dr. Ardiansyah — Desain Feed & Carousel Instagram',
      en: 'Dr. Ardiansyah — Instagram Feed & Carousels',
    },
    subtitle: {
      id: '@arditammar · Konten Edukasi & Personal Brand',
      en: '@arditammar · Personal Brand & Carousels',
    },
    rationale: {
      id: 'Membuat desain carousel kutipan dan poster ucapan untuk akun Dr. Ardiansyah Tammar, M.Si. Warna latar gelap yang tenang dan ukuran huruf yang pas dipilih agar tulisan tetap nyaman dibaca lewat layar HP.',
      en: 'Created quote carousels and announcement visuals for Dr. Ardiansyah Tammar, M.Si. Calm dark tones and clean typography make each slide comfortable to read on mobile screens.',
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
    imageSrc: '/images/creative/jembatan-ilmu-motion.webp',
    tools: ['Remotion', 'Canva', 'CapCut'],
    title: {
      id: 'Jembatan Ilmu — Video Edukasi Ringkasan Buku',
      en: 'Jembatan Ilmu — Short Book Insight Videos',
    },
    subtitle: {
      id: '@jembatanilmuku · Konten Harian TikTok',
      en: '@jembatanilmuku · Daily TikTok Series',
    },
    rationale: {
      id: 'Membuat template video edukasi harian bertema papan tulis untuk akun "1 Hari, 1 Buku, 1 Bab". Format sampul dan teks yang seragam membuat produksi video harian lebih cepat sekaligus mudah diingat penonton.',
      en: 'Built a repeatable chalkboard-style video template for the daily "1 Day, 1 Book, 1 Chapter" TikTok channel. Consistent thumbnails and clear text layouts speed up daily production and help viewers recognize the channel right away.',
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
    imageSrc: '/images/creative/tarekat-al-muhammadiyah.webp',
    tools: ['CapCut', 'Canva'],
    title: {
      id: 'Tarekat Al-Muhammadiyah — Editing Video Kajian',
      en: 'Tarekat Al-Muhammadiyah — Short Video Editing',
    },
    subtitle: {
      id: '@tarekatalmuhammadiyah.id · Editing CapCut & TikTok',
      en: '@tarekatalmuhammadiyah.id · CapCut Editing & TikTok',
    },
    rationale: {
      id: 'Mengerjakan editing potongan video kajian "Ngaji Tasawuf" menggunakan CapCut beserta desain sampul yang rapi untuk TikTok. Penempatan judul yang jelas di bagian atas membantu penonton langsung memahami topik kajian sejak detik pertama.',
      en: 'Edited short "Ngaji Tasawuf" lecture clips in CapCut along with matching cover designs for TikTok. Clear headline placement at the top helps viewers grasp each topic immediately.',
    },
  },
];
