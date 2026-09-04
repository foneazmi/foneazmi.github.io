import { memo } from 'react';

interface MarqueeProps {
  skills: string[];
}

export const Marquee = memo(({ skills }: MarqueeProps) => {
  if (!skills || skills.length === 0) {
    return null;
  }

  // Duplicate once so the -50% translation loops seamlessly
  const row = [...skills, ...skills];

  return (
    <div
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y border-white/10 bg-ink/70 py-5 marquee-hover"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee">
        {row.map((skill, index) => (
          <span
            key={`skill-${index}`}
            className="flex items-center gap-10 whitespace-nowrap px-5 font-mono text-xs uppercase tracking-[0.35em] text-zinc-500"
          >
            {skill}
            <span className="text-accent text-sm tracking-normal">✦</span>
          </span>
        ))}
      </div>

      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-ink to-transparent" />
    </div>
  );
});

Marquee.displayName = 'Marquee';
