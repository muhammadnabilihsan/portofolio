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
        className="flex h-[320px] sm:h-[360px] w-full items-center justify-center bg-zinc-100 text-slate-400 font-mono text-2xl font-semibold tracking-widest select-none"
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
      className="mx-auto block h-[300px] sm:h-[360px] lg:h-[390px] w-auto max-w-full object-contain object-bottom select-none"
    />
  );
}
