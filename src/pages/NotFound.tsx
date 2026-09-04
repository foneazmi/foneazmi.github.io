import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = memo(() => {
  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="mx-auto max-w-md space-y-8 px-4 text-center">
        <p className="eyebrow">error — lost signal</p>
        <div className="space-y-3">
          <h1 className="font-display text-8xl font-bold tracking-tight text-paper">
            <span className="sr-only">404</span>
            <span aria-hidden="true">
              4<span className="text-accent">0</span>4
            </span>
          </h1>
          <p className="font-serif text-3xl italic text-zinc-200">
            Page Not Found
          </p>
        </div>
        <p className="text-sm leading-relaxed text-zinc-500">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm text-ink transition-colors hover:bg-paper"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-mono text-sm text-zinc-300 transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
});

NotFound.displayName = 'NotFound';

export default NotFound;
