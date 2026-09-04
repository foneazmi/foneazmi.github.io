import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/types';

interface PortfolioCardProps {
  item: PortfolioItem;
  index: number;
}

export const PortfolioCard = memo(({ item, index }: PortfolioCardProps) => {
  const hasImage = !!item.image && !item.text;
  const stack = item.stack ?? [];
  const visibleStack = stack.slice(0, 4);
  const extraStack = stack.length - visibleStack.length;

  return (
    <a
      href={item.link || '#'}
      target={item.link ? '_blank' : undefined}
      rel={item.link ? 'noreferrer noopener' : undefined}
      className="
                group relative flex h-full flex-col overflow-hidden rounded-3xl
                border border-white/10 bg-white/[0.02] transition-all duration-300
                hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/[0.04]
            "
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Cover */}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10">
        {hasImage ? (
          <>
            <div
              className="absolute inset-0 z-10 bg-linear-to-t from-ink/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
              loading="lazy"
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-white/[0.05] to-transparent">
            {item.text ? (
              <span className="px-6 text-center font-mono text-sm uppercase tracking-[0.3em] text-zinc-400">
                {item.text}
              </span>
            ) : (
              <span
                className="select-none text-6xl transition-transform duration-500 group-hover:scale-110"
                aria-hidden="true"
              >
                {item.icon}
              </span>
            )}
          </div>
        )}

        {/* Arrow */}
        {item.link && (
          <div
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink/60 text-zinc-300 backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-paper transition-colors duration-300 group-hover:text-accent sm:text-xl">
            {item.title}
          </h3>
          <span className="font-mono text-xs text-zinc-600">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-500">
          {item.description}
        </p>

        {stack.length > 0 && (
          <p className="mt-4 font-mono text-xs text-zinc-600">
            {visibleStack.join(' / ')}
            {extraStack > 0 && ` / +${extraStack}`}
          </p>
        )}
      </div>
    </a>
  );
});

PortfolioCard.displayName = 'PortfolioCard';
