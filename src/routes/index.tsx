import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from '@/layouts/MainLayout';

const Home = lazy(() => import("@/pages/Home"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const Experience = lazy(() => import("@/pages/Experience"));
const Cake = lazy(() => import("@/pages/Cake"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const PageLoading = () => (
  <div
    className="flex min-h-[50vh] items-center justify-center text-white/60"
    role="status"
    aria-label="Loading page"
  >
    Loading…
  </div>
);

export const AppRouter = () => {
  return (
    <Routes>
      {/* All other routes use MainLayout */}
      <Route path="/" element={<MainLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<PageLoading />}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="portfolio"
          element={
            <Suspense fallback={<PageLoading />}>
              <Portfolio />
            </Suspense>
          }
        />
        <Route
          path="experience"
          element={
            <Suspense fallback={<PageLoading />}>
              <Experience />
            </Suspense>
          }
        />
        <Route
          path="cake"
          element={
            <Suspense fallback={<PageLoading />}>
              <Cake />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<PageLoading />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
};
