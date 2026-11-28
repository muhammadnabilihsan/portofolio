import { useState } from 'react';

interface HeroPortraitProps {
  src: string;
  alt: string;
}

export default function HeroPortrait({ src, alt }: HeroPortraitProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="portrait-fade-mask relative mx-auto flex h-[320px] w-[260px] sm:h-[380px] sm:w-[310px] lg:h-[470px] lg:w-[380px] items-end justify-center select-none"
      >
        <svg
          viewBox="0 0 380 470"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
        >
          <defs>
            <linearGradient id="silhouetteGrad" x1="190" y1="60" x2="190" y2="470" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#131C31" />
              <stop offset="100%" stopColor="#0B1120" />
            </linearGradient>
            <linearGradient id="goldRim" x1="120" y1="80" x2="260" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D6B472" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#D6B472" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#D6B472" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle architectural halo ring */}
          <circle cx="190" cy="186" r="118" stroke="url(#goldRim)" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="190" cy="186" r="92" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* Clean executive portrait silhouette */}
          <path
            d="M190 96C157 96 135 122 135 157C135 191 157 220 190 220C223 220 245 191 245 157C245 122 223 96 190 96Z"
            fill="url(#silhouetteGrad)"
            stroke="url(#goldRim)"
            strokeWidth="1.25"
          />
          <path
            d="M54 470C60 364 108 296 190 296C272 296 320 364 326 470H54Z"
            fill="url(#silhouetteGrad)"
            stroke="url(#goldRim)"
            strokeWidth="1.25"
          />
          {/* Collar / lapel geometric accent */}
          <path d="M162 298L190 352L218 298" stroke="#D6B472" strokeOpacity="0.45" strokeWidth="1.25" />

          {/* Centered Monogram Badge */}
          <rect
            x="156"
            y="140"
            width="68"
            height="34"
            rx="17"
            fill="#0B1120"
            fillOpacity="0.72"
            stroke="#D6B472"
            strokeOpacity="0.35"
          />
          <text
            x="190"
            y="162"
            textAnchor="middle"
            fill="#D6B472"
            fontFamily="JetBrains Mono, monospace"
            fontSize="13"
            fontWeight="500"
            letterSpacing="2.5"
          >
            MNI
          </text>
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={560}
      height={688}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className="portrait-fade-mask mx-auto block h-[310px] sm:h-[360px] lg:h-[430px] xl:h-[465px] w-auto max-w-[85vw] sm:max-w-none object-contain object-bottom select-none pointer-events-none drop-shadow-[0_14px_32px_rgba(0,0,0,0.35)]"
    />
  );
}
