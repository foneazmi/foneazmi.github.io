import { memo } from 'react';
import { useMe } from '@/context/MeContext';
import { ExperienceItem } from '@/components/features/ExperienceItem';

const Experience = memo(() => {
  const data = useMe();

  if (data.loading) {
    return (
      <div
        className="flex items-center justify-center min-h-[70vh]"
        role="status"
        aria-label="Loading experience"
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
        aria-label="Error loading experience"
      >
        <span className="text-3xl">☠️</span>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl pb-16 animate-fade-in">
      {/* Header */}
      <section className="pb-14 pt-8 lg:pt-12">
        <p className="eyebrow">trajectory — where i've been</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-paper sm:text-6xl">
          Experience
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">
          My professional journey and work history
        </p>
      </section>

      {/* Experience Timeline */}
      <section className="relative ml-2 border-l border-white/10" aria-label="Work history">
        {data.experiences.map((exp, idx) => (
          <ExperienceItem
            key={`${exp.company}-${idx}`}
            data={exp}
            index={idx}
            isLast={idx === data.experiences.length - 1}
          />
        ))}
      </section>
    </div>
  );
});

Experience.displayName = 'Experience';

export default Experience;
