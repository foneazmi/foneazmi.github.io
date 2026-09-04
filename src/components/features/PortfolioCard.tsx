import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/types';

interface PortfolioCardProps {
  item: PortfolioItem;
  index: number;
}

export const PortfolioCard = memo(({ item, index }: PortfolioCardProps) => {
  const hasImage = !!item.image && !item.text;
  const displayContent = item.text || item.icon;
  const stack = item.stack ?? [];
  const visibleStack = stack.slice(0, 4);
  const extraStack = stack.length - visibleStack.length;

  return (
    <a
      href={item.link || '#'}
      target={item.link ? '_blank' : undefined}
      rel={item.link ? 'noreferrer noopener' : undefined}
      className="
                group relative -mx-2 grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/10
                px-2 py-7 transition-colors duration-300 hover:bg-white/[0.03] sm:-mx-4 sm:grid-cols-[3rem_auto_1fr_auto] sm:gap-8 sm:px-4 sm:py-9
            "
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Index */}
      <span className="font-mono text-sm text-zinc-600 transition-colors duration-300 group-hover:text-accent">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Thumbnail */}
      <div className="hidden h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:flex">
        {hasImage ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
            loading="lazy"
          />
        ) : (
          <span className="select-none text-3xl" aria-hidden="true">
            {displayContent}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="min-w-0">
        <h3 className="text-xl font-bold tracking-tight text-paper transition-colors duration-300 group-hover:text-accent sm:text-2xl">
          {item.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 max-w-xl text-sm leading-relaxed text-zinc-500">
          {item.description}
        </p>

        {stack.length > 0 && (
          <p className="mt-3 font-mono text-xs text-zinc-600">
            {visibleStack.join(' / ')}
            {extraStack > 0 && ` / +${extraStack}`}
          </p>
        )}
      </div>

      {/* Arrow */}
      <div
        className="flex h-10 w-10 items-center justify-center justify-self-end rounded-full border border-white/10 text-zinc-500 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
        aria-hidden="true"
      >
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </div>
    </a>
  );
});

PortfolioCard.displayName = 'PortfolioCard';
