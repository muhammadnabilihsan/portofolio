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
        className="flex h-full w-full items-center justify-center bg-neutral-100 text-slate-400 font-mono text-2xl font-semibold tracking-widest select-none"
      >
        MNI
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
      className="h-full w-full object-cover object-top scale-[1.06] origin-top select-none"
    />
  );
}
