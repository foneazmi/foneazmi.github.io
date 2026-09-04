import { memo } from 'react';
import { useMe } from '@/context/MeContext';
import { PortfolioCard } from '@/components/features/PortfolioCard';

const Portfolio = memo(() => {
  const data = useMe();

  if (data.loading) {
    return (
      <div
        className="flex items-center justify-center min-h-[70vh]"
        role="status"
        aria-label="Loading portfolio"
      >
        <span className="text-3xl">🙈 🙉 🙊</span>
      </div>
    );
  }

  // Offline-first: Show error only if we have no data at all
  // If API fails but we have cached data, show the cached data instead
  if (data.error && !data.name) {
    return (
      <div
        className="flex items-center justify-center min-h-[70vh]"
        role="alert"
        aria-label="Error loading portfolio"
      >
        <span className="text-3xl">☠️</span>
      </div>
    );
  }

  const count = String(data.portfolio.length).padStart(2, '0');

  return (
    <div className="mx-auto w-full max-w-6xl pb-16 animate-fade-in">
      {/* Header */}
      <section className="pb-12 pt-8 lg:pt-12">
        <p className="eyebrow">
          index — selected projects <span className="text-accent">({count})</span>
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-paper sm:text-6xl">
          Portfolio
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">
          A collection of projects, apps, and experiments I've worked on.
        </p>
      </section>

      {/* Projects Index */}
      <section aria-label="Portfolio projects" className="border-t border-white/10">
        {data.portfolio.map((item, index) => (
          <PortfolioCard key={`${item.title}-${index}`} item={item} index={index} />
        ))}
      </section>
    </div>
  );
});

Portfolio.displayName = 'Portfolio';

export default Portfolio;
