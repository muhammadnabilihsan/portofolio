# Portfolio Assets Replacement Guide

Every image slot in this portfolio renders cleanly out of the box using bespoke editorial SVG placeholders (and a fallback monogram silhouette for the hero portrait). Drop your real files into the exact paths below to replace placeholders seamlessly.

---

## 1. Hero Portrait & CV

| Asset | Exact Path | Notes |
| --- | --- | --- |
| Hero Cutout Portrait | `public/images/nabil-portrait.webp` | Transparent PNG/WebP cutout (recommended `900×1100px`, subject centered toward bottom). Bottom edge fades smoothly into the Proof Strip via CSS mask. |
| Resume / CV PDF | `public/cv/M-Nabil-Ihsan-CV.pdf` | Linked from the `Download CV` / `Unduh CV` button in Section 2. |
| Social Share (OG) Image | `public/images/og-cover.svg` (or update `ogImage` in `BaseLayout.astro` to `.png`/`.webp`) | Recommended `1200×630px` for OpenGraph and Twitter cards. |

---

## 2. Engineering Case Study Covers & Screenshots

Update the file directly (or change the extension in the frontmatter/MDX `<ScreenshotGrid />` from `.svg` to `.webp` / `.png` once your real screenshots are ready):

### PW IPNU Sulawesi Selatan Organizational Portal
- Cover image: `public/images/works/pw-ipnu-sulsel-cover.svg` (replace or update `coverImage` in `src/content/works/{en,id}/pw-ipnu-sulsel-portal.mdx`)
- Screenshot 1 (3D Map): `public/images/works/pw-ipnu-screen-map.svg`
- Screenshot 2 (FilamentPHP Admin): `public/images/works/pw-ipnu-screen-admin.svg`
- Screenshot 3 (Digital KTA): `public/images/works/pw-ipnu-screen-kta.svg`

### AI-Assisted Finance Telegram Bot
- Cover image: `public/images/works/ai-finance-bot-cover.svg` (replace or update `coverImage` in `src/content/works/{en,id}/ai-finance-telegram-bot.mdx`)
- Screenshot 1 (Telegram Voice Parsing): `public/images/works/ai-finance-screen-chat.svg`
- Screenshot 2 (Google Sheets Sync): `public/images/works/ai-finance-screen-sheets.svg`
- Screenshot 3 (Weekly Digest & `/backup`): `public/images/works/ai-finance-screen-summary.svg`

---

## 3. Design & Motion Archive (`src/data/creative.ts`)

All gallery cards use a `4:5` portrait aspect ratio (`800×1000px` or `1080×1350px` recommended).

| Item ID | Poster / Image Path | Optional Motion Video Path |
| --- | --- | --- |
| `editorial-ai-systems-carousel` | `public/images/creative/editorial-carousel-01.svg` | — |
| `remotion-kinetic-type` | `public/images/creative/motion-kinetic-01.svg` | `public/videos/remotion-kinetic-study.mp4` |
| `regional-tech-summit-poster` | `public/images/creative/event-poster-01.svg` | — |
| `organizational-social-system` | `public/images/creative/social-system-01.svg` | — |
| `product-motion-reel` | `public/images/creative/motion-reel-01.svg` | `public/videos/interface-motion-reel.mp4` |
| `brand-monogram-identity` | `public/images/creative/brand-identity-01.svg` | — |

> **Tip for Motion Items:** Drop muted H.264 `.mp4` clips into `public/videos/` using the filenames above. They will automatically play on card hover and inside the Lightbox modal while using the poster image as fallback.

---

## 4. Direct Contact & Social Placeholders (`src/data/site.ts`)

Update placeholder links in `src/data/site.ts`:
- `email`: currently `hello@nabilihsan.dev`
- `socials.linkedin`: placeholder URL
- `socials.whatsapp`: placeholder `wa.me` link
- `socials.telegram`: placeholder `t.me` handle
- `socials.github` (`https://github.com/muhammadnabilihsan`) and `socials.instagram` (`https://www.instagram.com/muhammad_nabilihsan/`) are already configured.
