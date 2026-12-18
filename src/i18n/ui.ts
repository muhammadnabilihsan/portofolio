export type Locale = 'id' | 'en';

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
      video: string;
    };
    modal: {
      category: string;
      tools: string;
      rationale: string;
      close: string;
      videoTag: string;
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
  id: {
    meta: {
      homeTitle: 'M Nabil Ihsan — Software & AI Engineer',
      homeDescription:
        'Portofolio M Nabil Ihsan dari Makassar. Membuat website, otomasi AI, desain grafis, dan editing video yang rapi serta mudah dipakai.',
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
      headlinePrefix: 'Membuat website, ',
      headlineHighlight: 'otomasi AI',
      headlineSuffix: ', dan konten visual yang rapi serta mudah dipakai.',
      secondaryCta: 'Lihat Proyek',
      statusLabel: 'Tersedia untuk Kerja & Freelance',
      location: 'Makassar, Indonesia',
      intro:
        'Saya membantu membangun aplikasi web, bot otomasi berbasis AI, desain grafis, dan editing video pendek yang siap langsung digunakan.',
      primaryCta: 'Diskusi Proyek',
      githubLabel: 'Profil GitHub',
      portraitAlt: 'Foto M Nabil Ihsan, Software dan AI Engineer',
      proofStrip: [
        { title: 'Website Fullstack', subtitle: 'Laravel · React · TypeScript' },
        { title: 'AI & Otomasi', subtitle: 'Python · FastAPI · LLM' },
        { title: 'Desain & Video', subtitle: 'Canva · Photoshop · CapCut' },
        { title: 'Deploy Server', subtitle: 'Linux VPS · IDCloudHost' },
      ],
    },
    about: {
      eyebrow: 'TENTANG SAYA',
      heading: 'Fokus pada hasil yang jelas, rapi, dan benar-benar berguna.',
      paragraphs: [
        'Halo, saya M Nabil Ihsan, Software & AI Engineer yang tinggal di Makassar. Sehari-hari saya membuat aplikasi web menggunakan Laravel, React, dan TypeScript, serta membangun bot dan otomasi AI dengan Python dan FastAPI agar pekerjaan rutin jadi jauh lebih cepat.',
        'Selain coding, saya juga mengerjakan desain grafis di Canva dan Adobe Photoshop, serta editing video pendek menggunakan CapCut dan Remotion. Mengerjakan sisi teknis sekaligus visual membantu saya membuat karya yang enak dilihat dan gampang dipahami pengguna.',
      ],
      downloadCv: 'Unduh CV',
    },
    capabilities: {
      eyebrow: 'LAYANAN & KEAHLIAN',
      heading: 'Yang bisa saya bantu kerjakan.',
      subtitle:
        'Mulai dari pembuatan website dan otomasi AI, sampai desain konten dan editing video sosial media.',
      cards: [
        {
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
        tools: 'Tools yang Dipakai',
        rationale: 'Penjelasan Singkat',
        close: 'Tutup pratinjau',
        videoTag: 'VIDEO',
        graphicTag: 'DESAIN',
        hoverToPlay: 'Pratinjau',
      },
    },
    contact: {
      eyebrow: 'HUBUNGI SAYA',
      heading:
        'Sedang mencari Software & AI Engineer, atau butuh bantuan membuat website dan konten visual?',
      primaryCta: 'Kirim Email',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      directLinksLabel: 'KONTAK & MEDIA SOSIAL',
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
        'Portfolio of M Nabil Ihsan based in Makassar, Indonesia. Building clear websites, practical AI automations, graphic design, and short-form video edits.',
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
      headlinePrefix: 'Building websites, ',
      headlineHighlight: 'AI automations',
      headlineSuffix: ', and clean visual content that is easy to use.',
      secondaryCta: 'View Projects',
      statusLabel: 'Open for Work & Freelance',
      location: 'Makassar, Indonesia',
      intro:
        'I build web apps, practical AI automation bots, graphic designs, and short-form videos ready for everyday use.',
      primaryCta: 'Start a Project',
      githubLabel: 'GitHub Profile',
      portraitAlt: 'Portrait of M Nabil Ihsan, Software and AI Engineer',
      proofStrip: [
        { title: 'Fullstack Web', subtitle: 'Laravel · React · TypeScript' },
        { title: 'AI & Automation', subtitle: 'Python · FastAPI · LLM' },
        { title: 'Design & Video', subtitle: 'Canva · Photoshop · CapCut' },
        { title: 'Server Deploy', subtitle: 'Linux VPS · IDCloudHost' },
      ],
    },
    about: {
      eyebrow: 'ABOUT ME',
      heading: 'Focused on work that is clear, tidy, and genuinely useful.',
      paragraphs: [
        'Hi, I am M Nabil Ihsan, a Software & AI Engineer based in Makassar, Indonesia. I build fullstack web applications with Laravel, React, and TypeScript, along with Python and FastAPI bots that simplify repetitive tasks.',
        'Alongside coding, I also create graphic designs in Canva and Adobe Photoshop, and edit short-form videos with CapCut and Remotion. Working across both engineering and visuals helps me keep every project easy to read and straightforward to use.',
      ],
      downloadCv: 'Download CV',
    },
    capabilities: {
      eyebrow: 'SERVICES & SKILLS',
      heading: 'What I can help you build.',
      subtitle:
        'From fullstack websites and AI bots to social media design and short-form video editing.',
      cards: [
        {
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
        tools: 'Tools Used',
        rationale: 'Overview',
        close: 'Close preview',
        videoTag: 'VIDEO',
        graphicTag: 'DESIGN',
        hoverToPlay: 'Preview',
      },
    },
    contact: {
      eyebrow: 'CONTACT',
      heading:
        'Looking for a Software & AI Engineer, or need help building a website and visual content?',
      primaryCta: 'Send an Email',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      directLinksLabel: 'DIRECT CHANNELS',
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
      discussCta: 'Start a Project',
    },
  },
};
