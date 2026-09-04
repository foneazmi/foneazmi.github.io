import { memo, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FloatingDock } from '@/components/layout/FloatingDock';
import { useMe } from '@/context/MeContext';

const MainLayout = memo(() => {
  const { pathname } = useLocation();
  const { name, job } = useMe();

  // Reset scroll when route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="min-h-screen font-sans text-zinc-100">
      {/* Background Effects */}
      <div
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-noise opacity-[0.05]" />
        <div className="absolute -top-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent/8 blur-[160px]" />
      </div>

      {/* Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="font-mono text-sm tracking-tight text-zinc-200 transition-colors hover:text-accent"
          >
            farkhan<span className="text-accent">.</span>azmi
          </Link>
          <p className="hidden font-mono text-xs text-zinc-500 sm:block">
            {job || 'portfolio'}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-0 flex min-h-screen flex-col pb-28">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-20 sm:px-6 lg:px-8 lg:pt-24">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 pb-6 font-mono text-xs text-zinc-600 sm:flex-row">
            <span>
              © {new Date().getFullYear()} {name || 'Farkhan Azmi'}
            </span>
            <span>
              designed & built with <span className="text-accent">♥</span> and
              too much coffee
            </span>
          </div>
        </footer>
      </main>

      {/* Navigation */}
      <FloatingDock />
    </div>
  );
});

MainLayout.displayName = 'MainLayout';

export default MainLayout;
