export type Locale = 'id' | 'en';

export type CapabilityTier = 'engineering' | 'creative';

export interface CapabilityCardItem {
  tier: CapabilityTier;
  eyebrow: string;
  title: string;
  description: string;
  deliverables: [string, string, string];
  featured?: boolean;
}

export interface ProofStripItem {
  title: string;
  subtitle: string;
}

export interface UIDictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    workTitleSuffix: string;
  };
  nav: {
    about: string;
    capabilities: string;
    works: string;
    creative: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    secondaryCta: string;
    statusLabel: string;
    location: string;
    intro: string;
    primaryCta: string;
    githubLabel: string;
    portraitAlt: string;
    proofStrip: ProofStripItem[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: [string, string];
    downloadCv: string;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    primaryTierLabel: string;
    creativeTierLabel: string;
    cards: CapabilityCardItem[];
    stackLabel: string;
  };
  works: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    columns: {
      project: string;
      category: string;
      year: string;
      action: string;
    };
    readCaseStudy: string;
    tryDemo: string;
    previewLabel: string;
  };
  creative: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filters: {
      all: string;
      graphic: string;
      video: string;
    };
    modal: {
      category: string;
      role: string;
      tools: string;
      rationale: string;
      viewExternal: string;
      close: string;
      videoTag: string;
      graphicTag: string;
      hoverToPlay: string;
    };
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtext: string;
    primaryCta: string;
    copyEmail: string;
    copied: string;
    directLinksLabel: string;
    whatsappSubtitle: string;
    copyright: string;
  };
  caseStudy: {
    backToWorks: string;
    category: string;
    year: string;
    role: string;
    techStack: string;
    liveDemo: string;
    sourceCode: string;
    nextProject: string;
    discussPrompt: string;
    discussCta: string;
  };
}

export const ui: Record<Locale, UIDictionary> = {
  id: {
    meta: {
      homeTitle: 'M Nabil Ihsan — Software & AI Engineer',
      homeDescription:
        'Portofolio M Nabil Ihsan dari Makassar. Membangun aplikasi web fullstack & otomasi AI — dengan eksekusi visual yang siap pakai.',
      workTitleSuffix: 'Studi Kasus — M Nabil Ihsan',
    },
    nav: {
      about: 'Tentang',
      capabilities: 'Layanan',
      works: 'Proyek',
      creative: 'Desain & Video',
      cta: 'Hubungi Saya',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      skipToContent: 'Langsung ke isi halaman',
    },
    hero: {
      eyebrow: 'SOFTWARE & AI ENGINEER',
      headlinePrefix: 'Membangun aplikasi web & ',
      headlineHighlight: 'otomasi AI',
      headlineSuffix: ' — dengan eksekusi visual yang siap pakai.',
      secondaryCta: 'Lihat Proyek',
      statusLabel: 'Tersedia untuk Kerja Penuh Waktu & Freelance',
      location: 'Makassar, Indonesia',
      intro:
        'Saya merancang sistem web fullstack dan bot otomasi AI untuk memangkas pekerjaan manual, sekaligus membantu kebutuhan desain visual dan video pendek agar produk lebih cepat menjangkau audiens.',
      primaryCta: 'Diskusi Proyek',
      githubLabel: 'Profil GitHub',
      portraitAlt: 'Foto M Nabil Ihsan, Software dan AI Engineer',
      proofStrip: [
        { title: 'Fullstack Web', subtitle: 'Laravel · React · TypeScript' },
        { title: 'AI & Otomasi', subtitle: 'Python · FastAPI · LLM' },
        { title: 'Visual & Motion', subtitle: 'Photoshop · Remotion · CapCut' },
        { title: 'Deployment', subtitle: 'Linux VPS · Production Ready' },
      ],
    },
    about: {
      eyebrow: 'TENTANG SAYA',
      heading: 'Menjembatani sistem yang kuat dengan tampilan yang mudah dipahami.',
      paragraphs: [
        'Halo, saya M Nabil Ihsan, Software & AI Engineer yang berbasis di Makassar. Fokus utama saya adalah membangun aplikasi web yang terstruktur serta sistem otomasi berbasis AI agar alur kerja tim maupun bisnis berjalan jauh lebih ringkas.',
        'Berbeda dari pengembang yang hanya berhenti di kode, saya juga terbiasa menangani desain grafis dan produksi video pendek. Kombinasi pola pikir teknis dan kepekaan visual ini membuat setiap sistem maupun konten yang saya kerjakan tidak hanya berjalan stabil, tetapi juga rapi, intuitif, dan langsung siap dipakai pengguna.',
      ],
      downloadCv: 'Unduh CV',
    },
    capabilities: {
      eyebrow: 'LAYANAN & KEAHLIAN',
      heading: 'Yang bisa saya bantu kerjakan.',
      subtitle:
        'Berfokus pada pengembangan sistem web dan otomasi AI, didukung eksekusi desain visual serta produksi video pendek.',
      primaryTierLabel: 'FOKUS UTAMA · ENGINEERING',
      creativeTierLabel: 'LAYANAN KREATIF',
      cards: [
        {
          tier: 'engineering',
          eyebrow: 'WEB',
          title: 'Pembuatan Website Fullstack',
          description:
            'Website profil, portal organisasi, hingga dashboard admin yang ringan, rapi, dan mudah dikelola setiap hari.',
          deliverables: [
            'Laravel, Inertia.js, React & TypeScript',
            'Dashboard Admin & Data Anggota (FilamentPHP)',
            'Fitur Peta 3D Interaktif & Deploy Online',
          ],
        },
        {
          tier: 'engineering',
          eyebrow: 'UNGGULAN · AI',
          title: 'Bot & Otomasi Berbasis AI',
          description:
            'Membantu memangkas pekerjaan manual berulang dengan bot Telegram, AI, dan sinkronisasi data otomatis.',
          deliverables: [
            'Bot Telegram dengan Python & FastAPI',
            'Baca Pesan Suara, Teks & Foto dengan AI',
            'Simpan Otomatis ke SQLite & Google Sheets',
          ],
          featured: true,
        },
        {
          tier: 'creative',
          eyebrow: 'DESAIN',
          title: 'Desain Grafis & Konten Sosial Media',
          description:
            'Desain visual yang bersih dan konsisten untuk kebutuhan poster acara, kajian, maupun feed Instagram harian.',
          deliverables: [
            'Desain dengan Canva & Adobe Photoshop',
            'Poster Acara, Flyer & Carousel Edukasi',
            'Template Feed Sosial Media yang Seragam',
          ],
        },
        {
          tier: 'creative',
          eyebrow: 'VIDEO',
          title: 'Editing Video Pendek & Motion',
          description:
            'Editing video vertikal untuk Reels dan TikTok yang nyaman ditonton, jelas pesannya, dan siap tayang.',
          deliverables: [
            'Editing Video Pendek dengan CapCut',
            'Video Teks Dinamis dengan Remotion',
            'Thumbnail & Format Konten Harian',
          ],
        },
      ],
      stackLabel: 'TEKNOLOGI & TOOLS YANG DIGUNAKAN',
    },
    works: {
      eyebrow: 'PROYEK PILIHAN',
      heading: 'Sistem yang sudah dibangun dan dipakai langsung.',
      subtitle:
        'Beberapa proyek website dan bot AI yang saya kerjakan dari awal perancangan sampai berjalan online.',
      columns: {
        project: 'Nama Proyek',
        category: 'Kategori',
        year: 'Waktu',
        action: 'Detail',
      },
      readCaseStudy: 'Lihat Detail Proyek',
      tryDemo: 'Coba Demo Interaktif',
      previewLabel: 'Pratinjau Proyek',
    },
    creative: {
      eyebrow: 'DESAIN & VIDEO',
      heading: 'Karya desain grafis & editing video.',
      subtitle:
        'Beberapa akun dan seri konten sosial media yang saya bantu kerjakan desain serta editing videonya.',
      filters: {
        all: 'Semua',
        graphic: 'Desain Grafis',
        video: 'Video & Editing',
      },
      modal: {
        category: 'Kategori',
        role: 'Peran',
        tools: 'Tools yang Dipakai',
        rationale: 'Penjelasan Singkat',
        viewExternal: 'Lihat Akun / Postingan',
        close: 'Tutup pratinjau',
        videoTag: 'VIDEO',
        graphicTag: 'DESAIN',
        hoverToPlay: 'Pratinjau',
      },
    },
    contact: {
      eyebrow: 'HUBUNGI SAYA',
      heading:
        'Sedang mencari Software & AI Engineer untuk tim Anda, atau butuh partner membangun sistem dan konten visual?',
      subtext:
        'Terbuka untuk peran penuh waktu (remote/onsite) maupun proyek freelance terukur.',
      primaryCta: 'Kirim Email',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      directLinksLabel: 'KONTAK & MEDIA SOSIAL',
      whatsappSubtitle: 'Chat langsung via WhatsApp',
      copyright: '© 2026 M Nabil Ihsan · Makassar, Indonesia.',
    },
    caseStudy: {
      backToWorks: 'Kembali ke Daftar Proyek',
      category: 'Kategori',
      year: 'Waktu',
      role: 'Peran',
      techStack: 'Tools & Teknologi',
      liveDemo: 'Buka Website',
      sourceCode: 'Lihat GitHub',
      nextProject: 'Proyek Berikutnya',
      discussPrompt: 'Ingin membuat sistem atau bot serupa?',
      discussCta: 'Diskusi Proyek',
    },
  },
  en: {
    meta: {
      homeTitle: 'M Nabil Ihsan — Software & AI Engineer',
      homeDescription:
        'Portfolio of M Nabil Ihsan based in Makassar, Indonesia. Building fullstack web apps & AI automation — backed by sharp visual execution.',
      workTitleSuffix: 'Project Details — M Nabil Ihsan',
    },
    nav: {
      about: 'About',
      capabilities: 'Services',
      works: 'Projects',
      creative: 'Design & Video',
      cta: 'Contact Me',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      eyebrow: 'SOFTWARE & AI ENGINEER',
      headlinePrefix: 'Building fullstack web apps & ',
      headlineHighlight: 'AI automation',
      headlineSuffix: ' — backed by sharp visual execution.',
      secondaryCta: 'View Selected Work',
      statusLabel: 'Available for Full-Time Roles & Freelance',
      location: 'Makassar, Indonesia',
      intro:
        'I engineer fullstack web systems and AI automation bots that eliminate repetitive work, complemented by graphic design and short-form video production to help products stand out.',
      primaryCta: 'Start a Conversation',
      githubLabel: 'GitHub Profile',
      portraitAlt: 'Portrait of M Nabil Ihsan, Software and AI Engineer',
      proofStrip: [
        { title: 'Fullstack Web', subtitle: 'Laravel · React · TypeScript' },
        { title: 'AI & Automation', subtitle: 'Python · FastAPI · LLM' },
        { title: 'Visual & Motion', subtitle: 'Photoshop · Remotion · CapCut' },
        { title: 'Deployment', subtitle: 'Linux VPS · Production Ready' },
      ],
    },
    about: {
      eyebrow: 'ABOUT ME',
      heading: 'Bridging reliable engineering with clear visual communication.',
      paragraphs: [
        'Hi, I’m M Nabil Ihsan, a Software & AI Engineer based in Makassar. My core focus is building structured web applications and AI-driven automation that streamline everyday operations and cut down manual overhead.',
        'Alongside engineering, I handle graphic design and short-form video production. Combining technical rigor with visual sensitivity allows me to ship products and content that are not only technically solid, but also clean, intuitive, and ready for real-world use.',
      ],
      downloadCv: 'Download CV',
    },
    capabilities: {
      eyebrow: 'SERVICES & SKILLS',
      heading: 'What I can help you build.',
      subtitle:
        'Anchored in fullstack engineering and AI automation, supported by graphic design and short-form video production.',
      primaryTierLabel: 'CORE FOCUS · ENGINEERING',
      creativeTierLabel: 'CREATIVE SERVICES',
      cards: [
        {
          tier: 'engineering',
          eyebrow: 'WEB',
          title: 'Fullstack Web Development',
          description:
            'Company sites, organizational portals, and clean admin dashboards built to be fast and easy to manage.',
          deliverables: [
            'Laravel, Inertia.js, React & TypeScript',
            'Admin Dashboards & Member Data (FilamentPHP)',
            'Interactive 3D Maps & Live Deployment',
          ],
        },
        {
          tier: 'engineering',
          eyebrow: 'FEATURED · AI',
          title: 'AI Bots & Automation',
          description:
            'Cut down repetitive manual work with Telegram bots, AI parsing, and automatic data syncing.',
          deliverables: [
            'Telegram Bots with Python & FastAPI',
            'Voice, Text & Receipt Parsing via AI',
            'Automatic Sync to SQLite & Google Sheets',
          ],
          featured: true,
        },
        {
          tier: 'creative',
          eyebrow: 'DESIGN',
          title: 'Graphic & Social Media Design',
          description:
            'Clean, consistent visual assets for event flyers, educational carousels, and daily Instagram feeds.',
          deliverables: [
            'Design in Canva & Adobe Photoshop',
            'Event Flyers, Posters & Carousels',
            'Consistent Social Media Templates',
          ],
        },
        {
          tier: 'creative',
          eyebrow: 'VIDEO',
          title: 'Short-Form Video Editing & Motion',
          description:
            'Clear vertical video edits for Reels and TikTok designed to keep viewers engaged.',
          deliverables: [
            'Short-Form Video Editing in CapCut',
            'Programmatic Kinetic Text in Remotion',
            'Thumbnails & Daily Video Formats',
          ],
        },
      ],
      stackLabel: 'TOOLS & TECHNOLOGIES',
    },
    works: {
      eyebrow: 'SELECTED PROJECTS',
      heading: 'Real systems built and deployed.',
      subtitle:
        'A closer look at web platforms and AI bots I built from planning through live deployment.',
      columns: {
        project: 'Project Name',
        category: 'Category',
        year: 'Timeline',
        action: 'Details',
      },
      readCaseStudy: 'Read Project Details',
      tryDemo: 'Try Interactive Demo',
      previewLabel: 'Project Preview',
    },
    creative: {
      eyebrow: 'DESIGN & VIDEO',
      heading: 'Graphic design & video editing work.',
      subtitle:
        'Selected social media accounts and content series where I handled graphic design and video editing.',
      filters: {
        all: 'All',
        graphic: 'Graphic Design',
        video: 'Video & Editing',
      },
      modal: {
        category: 'Category',
        role: 'Role',
        tools: 'Tools Used',
        rationale: 'Overview',
        viewExternal: 'View Profile / Post',
        close: 'Close preview',
        videoTag: 'VIDEO',
        graphicTag: 'DESIGN',
        hoverToPlay: 'Preview',
      },
    },
    contact: {
      eyebrow: 'CONTACT',
      heading:
        'Looking for a Software & AI Engineer for your team, or need a partner to ship web systems and visual content?',
      subtext:
        'Open to full-time roles (remote/onsite) and scoped freelance collaborations.',
      primaryCta: 'Send an Email',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      directLinksLabel: 'DIRECT CHANNELS',
      whatsappSubtitle: 'Chat directly on WhatsApp',
      copyright: '© 2026 M Nabil Ihsan · Makassar, Indonesia.',
    },
    caseStudy: {
      backToWorks: 'Back to Projects',
      category: 'Category',
      year: 'Timeline',
      role: 'Role',
      techStack: 'Tools & Stack',
      liveDemo: 'Open Live Site',
      sourceCode: 'View GitHub',
      nextProject: 'Next Project',
      discussPrompt: 'Need a similar website or automation bot?',
      discussCta: 'Start a Conversation',
    },
  },
};
