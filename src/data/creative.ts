import type { Locale } from '../i18n/ui';

export type CreativeCategory = 'graphic' | 'motion';

export interface CreativeItem {
  id: string;
  category: CreativeCategory;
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
    id: 'editorial-ai-systems-carousel',
    category: 'graphic',
    year: '2026',
    imageSrc: '/images/creative/editorial-carousel-01.svg',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    title: {
      en: 'Applied AI Workflow Editorial',
      id: 'Editorial Alur Kerja AI Terapan',
    },
    subtitle: {
      en: 'Editorial Carousel · 8 Slides',
      id: 'Carousel Editorial · 8 Slide',
    },
    rationale: {
      en: 'Designed to break down LLM automation pipelines into calm, scannable visual cards for technical and non-technical readers alike. A strict 12-column grid with restrained gold accents guides eye movement across diagrams without visual noise.',
      id: 'Dirancang untuk memecah alur otomasi LLM menjadi kartu visual yang tenang dan mudah dipindai bagi pembaca teknis maupun umum. Grid 12 kolom dengan aksen emas terkendali mengarahkan fokus pembaca pada diagram tanpa gangguan visual.',
    },
  },
  {
    id: 'remotion-kinetic-type',
    category: 'motion',
    year: '2026',
    imageSrc: '/images/creative/motion-kinetic-01.svg',
    videoSrc: '/videos/remotion-kinetic-study.mp4',
    tools: ['Remotion', 'React', 'TypeScript'],
    title: {
      en: 'Programmatic Kinetic Typography',
      id: 'Tipografi Kinetik Terprogram',
    },
    subtitle: {
      en: 'Remotion Study · 60fps',
      id: 'Studi Remotion · 60fps',
    },
    rationale: {
      en: 'Built as a reusable Remotion template that synchronizes display typography transitions directly to timestamped voiceover markers. Spring easing curves and high-contrast slate framing keep short-form technical explainers legible on mobile screens.',
      id: 'Dibangun sebagai template Remotion yang menyinkronkan transisi tipografi langsung dengan penanda waktu voiceover. Kurva easing pegas dan kontras warna gelap menjaga konten penjelasan teknis tetap jelas di layar ponsel.',
    },
  },
  {
    id: 'regional-tech-summit-poster',
    category: 'graphic',
    year: '2026',
    imageSrc: '/images/creative/event-poster-01.svg',
    tools: ['Adobe Illustrator', 'Typography Systems'],
    title: {
      en: 'Makassar Youth Tech Forum',
      id: 'Forum Teknologi Pemuda Makassar',
    },
    subtitle: {
      en: 'Event Poster & Key Visual',
      id: 'Poster Acara & Key Visual',
    },
    rationale: {
      en: 'Created an architectural key visual for a regional student leadership and technology summit in South Sulawesi. Oversized geometric display numerals anchor the schedule hierarchy so essential event details remain readable from across a venue.',
      id: 'Menyusun key visual bergaya arsitektural untuk forum kepemimpinan pelajar dan teknologi di Sulawesi Selatan. Angka display geometris berukuran besar menjadi jangkar hierarki jadwal agar informasi acara tetap terbaca dari jarak jauh.',
    },
  },
  {
    id: 'organizational-social-system',
    category: 'graphic',
    year: '2026',
    imageSrc: '/images/creative/social-system-01.svg',
    tools: ['Adobe Photoshop', 'Grid Templates'],
    title: {
      en: 'Modular Announcement System',
      id: 'Sistem Pengumuman Modular',
    },
    subtitle: {
      en: 'Social Media Design System',
      id: 'Sistem Desain Media Sosial',
    },
    rationale: {
      en: 'Standardized recurring organizational announcements into modular portrait frames with interchangeable header pills and photography masks. The system reduced turnaround time for weekly publications while maintaining a cohesive institutional identity.',
      id: 'Menstandarkan pengumuman rutin organisasi ke dalam bingkai potret modular dengan pil kategori dan masking foto yang konsisten. Sistem ini mempercepat produksi publikasi mingguan sambil menjaga identitas visual tetap selaras.',
    },
  },
  {
    id: 'product-motion-reel',
    category: 'motion',
    year: '2026',
    imageSrc: '/images/creative/motion-reel-01.svg',
    videoSrc: '/videos/interface-motion-reel.mp4',
    tools: ['Remotion', 'TypeScript', 'CSS Motion'],
    title: {
      en: 'Interface Telemetry Motion Reel',
      id: 'Reel Motion Telemetri Antarmuka',
    },
    subtitle: {
      en: 'Short-Form UI Motion · 9:16',
      id: 'Motion UI Format Pendek · 9:16',
    },
    rationale: {
      en: 'A programmatic UI showcase translating dashboard state transitions and Telegram bot notifications into paced portrait motion sequences. Deliberate pause beats let viewers absorb interface details instead of rushing through rapid cuts.',
      id: 'Eksplorasi visual UI terprogram yang menerjemahkan transisi dashboard dan notifikasi bot Telegram ke dalam urutan motion potret yang terukur. Jeda ritmis memberi ruang bagi penonton untuk menangkap detail antarmuka secara utuh.',
    },
  },
  {
    id: 'brand-monogram-identity',
    category: 'graphic',
    year: '2025',
    imageSrc: '/images/creative/brand-identity-01.svg',
    tools: ['Adobe Illustrator', 'Brand Guidelines'],
    title: {
      en: 'Editorial Brand Identity Study',
      id: 'Studi Identitas Brand Editorial',
    },
    subtitle: {
      en: 'Identity & Stationery System',
      id: 'Sistem Identitas & Alat Tulis',
    },
    rationale: {
      en: 'Explored a quiet editorial identity pairing sharp serif-inspired contrast with utilitarian monospace metadata across digital cards and print layouts. Warm off-white tones soften deep navy surfaces to balance warmth with technical credibility.',
      id: 'Mengeksplorasi identitas editorial tenang yang memadukan kontras huruf tegas dengan metadata monospace fungsional pada kartu digital dan cetak. Nada hangat off-white menyeimbangkan warna navy gelap agar terasa dekat sekaligus kredibel.',
    },
  },
];
