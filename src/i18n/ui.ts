export type Locale = 'en' | 'id';

export interface CapabilityCardItem {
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
    previewLabel: string;
  };
  creative: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filters: {
      all: string;
      graphic: string;
      motion: string;
    };
    modal: {
      category: string;
      tools: string;
      rationale: string;
      close: string;
      motionTag: string;
      graphicTag: string;
      hoverToPlay: string;
    };
  };
  contact: {
    eyebrow: string;
    heading: string;
    primaryCta: string;
    copyEmail: string;
    copied: string;
    directLinksLabel: string;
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
  en: {
    meta: {
      homeTitle: 'M Nabil Ihsan — Software & AI Engineer',
      homeDescription:
        'Portfolio of M Nabil Ihsan, Software & AI Engineer based in Makassar, Indonesia. Fullstack web systems, AI workflow automations, and clear visual interfaces.',
      workTitleSuffix: 'Engineering Case Study — M Nabil Ihsan',
    },
    nav: {
      about: 'About',
      capabilities: 'Capabilities',
      works: 'Works',
      creative: 'Creative',
      cta: 'Start a Project',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      eyebrow: 'SOFTWARE & AI ENGINEER',
      headlinePrefix: 'Building practical web systems, ',
      headlineHighlight: 'AI automations',
      headlineSuffix: ', and clear visual interfaces.',
      secondaryCta: 'View Selected Works',
      statusLabel: 'Open for Tech Roles & Freelance',
      location: 'Makassar, ID · UTC+8 (WITA)',
      intro:
        'Developing maintainable fullstack applications, Python AI workflows, and thoughtful visual communication from concept to deployment.',
      primaryCta: 'Start a Project',
      githubLabel: 'GitHub Profile',
      portraitAlt: 'Portrait of M Nabil Ihsan, Software and AI Engineer',
      proofStrip: [
        { title: 'Fullstack Web', subtitle: 'Laravel · React · TypeScript' },
        { title: 'AI & Automation', subtitle: 'Python · FastAPI · LLM' },
        { title: 'Visual & Motion', subtitle: 'Brand Design · Remotion' },
        { title: 'Production Ready', subtitle: 'Linux VPS · Cloud Deploy' },
      ],
    },
    about: {
      eyebrow: 'ABOUT ME',
      heading: 'Engineered for reliability, shaped with visual clarity.',
      paragraphs: [
        'I am M Nabil Ihsan, a Software & AI Engineer based in Makassar, Indonesia. My engineering work centers on shipping practical fullstack web platforms—using Laravel, React, TypeScript, and modern databases—alongside Python and FastAPI services that turn repetitive manual work into dependable AI-assisted automations.',
        'Alongside software engineering, I bring direct experience in graphic design and programmatic motion with Remotion. Working across both code and visual hierarchy helps me keep interfaces readable, systems structured, and deliverables cohesive without handoff friction.',
      ],
      downloadCv: 'Download CV',
    },
    capabilities: {
      eyebrow: 'CAPABILITIES',
      heading: 'Technical depth meets visual craft.',
      subtitle:
        'Structured engineering practices paired with deliberate visual execution across web, automation, and motion.',
      cards: [
        {
          eyebrow: 'ENGINEERING',
          title: 'Fullstack Web Development',
          description:
            'End-to-end web portals, internal admin dashboards, and interactive 3D web experiences built for daily operation.',
          deliverables: [
            'Laravel, Inertia.js, React & TypeScript',
            'Role-based Admin Systems & FilamentPHP',
            'Interactive 3D Web & Production Deploy',
          ],
        },
        {
          eyebrow: 'FEATURED · AI',
          title: 'AI & Workflow Automation',
          description:
            'Focused backend services that connect LLMs, messaging bots, and structured storage to remove operational friction.',
          deliverables: [
            'Python, FastAPI & Telegram Bot Workflows',
            'LLM Parsing & Structured Data Extraction',
            'SQLite / PostgreSQL & Google Sheets Sync',
          ],
          featured: true,
        },
        {
          eyebrow: 'VISUAL',
          title: 'Graphic & Brand Design',
          description:
            'Clear visual systems and editorial layouts crafted to communicate complex topics with consistent typography.',
          deliverables: [
            'Brand Identity & Visual Guidelines',
            'Editorial Carousels & Event Flyers',
            'Cohesive Social Media Design Systems',
          ],
        },
        {
          eyebrow: 'MOTION',
          title: 'Programmatic Motion & Video',
          description:
            'Code-driven motion graphics and paced visual storytelling tailored for explainers and short-form publishing.',
          deliverables: [
            'Remotion Kinetic Typography Systems',
            'Audio & Voiceover Timing Synchronization',
            'Reusable Short-Form Visual Templates',
          ],
        },
      ],
      stackLabel: 'CORE STACK & SOFTWARE',
    },
    works: {
      eyebrow: 'SELECTED ENGINEERING WORKS',
      heading: 'Systems built for real use.',
      subtitle:
        'A closer look at production web platforms and AI-assisted backend workflows, documented from architecture to deployment.',
      columns: {
        project: 'Project Title',
        category: 'Category',
        year: 'Year',
        action: 'Case Study',
      },
      readCaseStudy: 'Read Case Study',
      previewLabel: 'Project Preview',
    },
    creative: {
      eyebrow: 'DESIGN & MOTION ARCHIVE',
      heading: 'Visual systems & motion studies.',
      subtitle:
        'Selected editorial graphics, event visuals, and code-driven motion studies produced alongside engineering work.',
      filters: {
        all: 'All',
        graphic: 'Graphic Design',
        motion: 'Motion',
      },
      modal: {
        category: 'Category',
        tools: 'Tools Used',
        rationale: 'Design Rationale',
        close: 'Close preview',
        motionTag: 'MOTION',
        graphicTag: 'GRAPHIC',
        hoverToPlay: 'Preview',
      },
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      heading:
        'Looking for a Software & AI Engineer, or need a system built with visual precision?',
      primaryCta: 'Send an Email',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      directLinksLabel: 'DIRECT CHANNELS',
      copyright: '© 2026 M Nabil Ihsan · Built with Astro, React & Tailwind CSS.',
    },
    caseStudy: {
      backToWorks: 'Back to Works',
      category: 'Category',
      year: 'Timeline',
      role: 'Role',
      techStack: 'Tech Stack',
      liveDemo: 'Live Preview',
      sourceCode: 'Source Code',
      nextProject: 'Next Case Study',
      discussPrompt: 'Have a similar system or workflow in mind?',
      discussCta: 'Start a Project',
    },
  },
  id: {
    meta: {
      homeTitle: 'M Nabil Ihsan — Software & AI Engineer',
      homeDescription:
        'Portofolio M Nabil Ihsan, Software & AI Engineer yang berbasis di Makassar, Indonesia. Membangun sistem web fungsional, otomasi AI, dan antarmuka visual yang rapi.',
      workTitleSuffix: 'Studi Kasus Engineering — M Nabil Ihsan',
    },
    nav: {
      about: 'Tentang',
      capabilities: 'Kapabilitas',
      works: 'Karya',
      creative: 'Kreatif',
      cta: 'Diskusi Proyek',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      skipToContent: 'Langsung ke konten utama',
    },
    hero: {
      eyebrow: 'SOFTWARE & AI ENGINEER',
      headlinePrefix: 'Membangun sistem web fungsional, ',
      headlineHighlight: 'otomasi berbasis AI',
      headlineSuffix: ', dan antarmuka visual yang rapi.',
      secondaryCta: 'Lihat Karya Pilihan',
      statusLabel: 'Terbuka untuk Peran Tech & Freelance',
      location: 'Makassar, ID · UTC+8 (WITA)',
      intro:
        'Mengembangkan aplikasi web fullstack yang terstruktur, alur kerja Python AI, serta komunikasi visual yang jelas hingga tahap produksi.',
      primaryCta: 'Diskusi Proyek',
      githubLabel: 'Profil GitHub',
      portraitAlt: 'Potret M Nabil Ihsan, Software dan AI Engineer',
      proofStrip: [
        { title: 'Fullstack Web', subtitle: 'Laravel · React · TypeScript' },
        { title: 'AI & Otomasi', subtitle: 'Python · FastAPI · LLM' },
        { title: 'Visual & Motion', subtitle: 'Desain Brand · Remotion' },
        { title: 'Siap Produksi', subtitle: 'Linux VPS · Cloud Deploy' },
      ],
    },
    about: {
      eyebrow: 'TENTANG SAYA',
      heading: 'Dirancang agar andal secara teknis, ditata dengan kejelasan visual.',
      paragraphs: [
        'Saya M Nabil Ihsan, seorang Software & AI Engineer yang berbasis di Makassar, Indonesia. Pekerjaan teknis saya berfokus pada pembangunan sistem web fullstack—menggunakan Laravel, React, TypeScript, serta basis data modern—bersamaan dengan layanan Python dan FastAPI yang mengubah proses manual menjadi otomasi AI yang dapat diandalkan.',
        'Selain rekayasa perangkat lunak, saya juga mengerjakan desain grafis dan motion terprogram menggunakan Remotion. Kemampuan lintas kode dan hierarki visual membantu saya menjaga antarmuka tetap mudah dibaca, sistem tertata rapi, dan hasil akhir konsisten tanpa hambatan koordinasi.',
      ],
      downloadCv: 'Unduh CV',
    },
    capabilities: {
      eyebrow: 'KAPABILITAS',
      heading: 'Kedalaman teknis dan eksekusi visual.',
      subtitle:
        'Praktik rekayasa perangkat lunak yang terstruktur dipadukan dengan eksekusi visual yang cermat di ranah web, otomasi, dan motion.',
      cards: [
        {
          eyebrow: 'ENGINEERING',
          title: 'Pengembangan Web Fullstack',
          description:
            'Portal web menyeluruh, panel admin internal, dan pengalaman web 3D interaktif yang dirancang untuk operasional harian.',
          deliverables: [
            'Laravel, Inertia.js, React & TypeScript',
            'Sistem Admin Berbasis Peran & FilamentPHP',
            'Web 3D Interaktif & Deployment Produksi',
          ],
        },
        {
          eyebrow: 'UNGGULAN · AI',
          title: 'AI & Otomasi Alur Kerja',
          description:
            'Layanan backend terarah yang menghubungkan LLM, bot pesan, dan penyimpanan terstruktur untuk memangkas kerja berulang.',
          deliverables: [
            'Python, FastAPI & Alur Kerja Bot Telegram',
            'Ekstraksi Data Terstruktur Berbasis LLM',
            'Sinkronisasi SQLite / PostgreSQL & Google Sheets',
          ],
          featured: true,
        },
        {
          eyebrow: 'VISUAL',
          title: 'Desain Grafis & Brand',
          description:
            'Sistem visual yang jelas dan tata letak editorial untuk menyampaikan pesan secara efektif dengan tipografi yang konsisten.',
          deliverables: [
            'Identitas Brand & Panduan Visual',
            'Carousel Editorial & Poster Acara',
            'Sistem Desain Media Sosial yang Konsisten',
          ],
        },
        {
          eyebrow: 'MOTION',
          title: 'Motion & Video Terprogram',
          description:
            'Grafis gerak berbasis kode dan ritme visual yang terukur untuk konten penjelasan maupun format pendek.',
          deliverables: [
            'Tipografi Kinetik dengan Remotion',
            'Sinkronisasi Audio & Voiceover Presisi',
            'Template Konten Visual Format Pendek',
          ],
        },
      ],
      stackLabel: 'STACK UTAMA & PERANGKAT LUNAK',
    },
    works: {
      eyebrow: 'KARYA ENGINEERING PILIHAN',
      heading: 'Sistem yang dibangun untuk kebutuhan nyata.',
      subtitle:
        'Dokumentasi ringkas platform web produksi dan otomasi backend berbasis AI, mulai dari arsitektur hingga deployment.',
      columns: {
        project: 'Judul Proyek',
        category: 'Kategori',
        year: 'Tahun',
        action: 'Studi Kasus',
      },
      readCaseStudy: 'Baca Studi Kasus',
      previewLabel: 'Pratinjau Proyek',
    },
    creative: {
      eyebrow: 'ARSIP DESAIN & MOTION',
      heading: 'Sistem visual & studi motion.',
      subtitle:
        'Kumpulan desain editorial, visual acara, dan eksperimen motion berbasis kode yang dikerjakan berdampingan dengan proyek engineering.',
      filters: {
        all: 'Semua',
        graphic: 'Desain Grafis',
        motion: 'Motion',
      },
      modal: {
        category: 'Kategori',
        tools: 'Perangkat',
        rationale: 'Alasan Desain',
        close: 'Tutup pratinjau',
        motionTag: 'MOTION',
        graphicTag: 'GRAFIS',
        hoverToPlay: 'Pratinjau',
      },
    },
    contact: {
      eyebrow: 'KONTAK LANGSUNG',
      heading:
        'Mencari Software & AI Engineer, atau ingin membangun sistem web dan visual yang rapi?',
      primaryCta: 'Kirim Email',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      directLinksLabel: 'KANAL LANGSUNG',
      copyright: '© 2026 M Nabil Ihsan · Dibangun dengan Astro, React & Tailwind CSS.',
    },
    caseStudy: {
      backToWorks: 'Kembali ke Karya',
      category: 'Kategori',
      year: 'Waktu',
      role: 'Peran',
      techStack: 'Tech Stack',
      liveDemo: 'Pratinjau Langsung',
      sourceCode: 'Kode Sumber',
      nextProject: 'Studi Kasus Berikutnya',
      discussPrompt: 'Memiliki kebutuhan sistem atau otomasi serupa?',
      discussCta: 'Diskusi Proyek',
    },
  },
};
