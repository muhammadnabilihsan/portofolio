# Portfolio Assets Guide

All live portfolio assets have been optimized to WebP/PNG and wired into production.

---

## 1. Core Identity & SEO Assets

| Asset | Path | Status |
| --- | --- | --- |
| Hero Cutout Portrait | `public/images/nabil-portrait.webp` | Ready (optimized WebP, ~75 KB) |
| Resume / CV PDF | `public/cv/M-Nabil-Ihsan-CV.pdf` | Ready (~106 KB) |
| Social Share (OG) Image | `public/images/og-cover.png` | Ready (`1200×630` PNG, ~68 KB) |
| Robots & Sitemap | `public/robots.txt` & `src/pages/sitemap.xml.ts` | Ready |

---

## 2. Engineering Case Study Screenshots (`public/images/works/`)

### PW IPNU Sulawesi Selatan Organizational Portal
- `pw-ipnu-sulsel-cover.webp`
- `pw-ipnu-screen-map.webp`
- `pw-ipnu-screen-admin.webp`
- `pw-ipnu-screen-berita.webp`

### AI-Assisted Finance Telegram Bot (CAFI)
- `ai-finance-bot-cover.webp`
- `ai-finance-screen-chat.webp`
- `ai-finance-screen-summary.webp`

---

## 3. Design & Motion Archive (`src/data/creative.ts` & `public/images/creative/`)

| Item ID | Image Path | Category |
| --- | --- | --- |
| `masjid-alkautsar-cltc` | `public/images/creative/masjid-alkautsar-cltc.webp` | Graphic Design |
| `arditammar-editorial` | `public/images/creative/arditammar-editorial.webp` | Graphic Design |
| `jembatan-ilmu-motion` | `public/images/creative/jembatan-ilmu-motion.webp` | Motion |
| `tarekat-al-muhammadiyah` | `public/images/creative/tarekat-al-muhammadiyah.webp` | Motion |

> To attach hover-play `.mp4` reels to any motion item later, place the compressed `.mp4` file in `public/videos/` and add `videoSrc: '/videos/<filename>.mp4'` to the item in `src/data/creative.ts`.

---

## 4. Direct Contact & Social Links (`src/data/site.ts`)
- Email: `nabilihsan070404@gmail.com`
- WhatsApp: `+62 822-3863-8607`
- GitHub: `https://github.com/muhammadnabilihsan`
- Instagram: `https://www.instagram.com/muhammad_nabilihsan/`
- LinkedIn & Telegram: verify handles in `src/data/site.ts` whenever updated.
