import { memo } from "react";
import { useMe } from "@/context/MeContext";
import { PortfolioCard } from "@/components/features/PortfolioCard";
import { SEO } from "@/components/common/SEO";

const PORTFOLIO_IMAGES: Record<string, string> = {
  "Stock Insight": "/images/frame_9_5uedrbv79w.webp",
  AppTrack: "/images/frame_5_wbdbksiofg.png",
  Cake: "/images/cake_BMYgHuVRAy.webp",
  Scifest: "/images/scifest_JDC8djuw4n.webp",
  ByCoffee: "/images/by_coffee_vhPTzofjma.webp",
  ChatBot: "/images/chatbot_wpCbITsdpC.webp",
  "Parking App": "/images/parking_FakZSCAbe2.webp",
  "Dark Khan": "/images/dark-khan-java-preview-BH4y.svg",
};

const Portfolio = memo(() => {
  const data = useMe();

  if (data.loading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        role="status"
        aria-label="Loading portfolio"
      >
        <span className="text-3xl">🙈 🙉 🙊</span>
      </div>
    );
  }

  if (data.error && !data.name) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        role="alert"
        aria-label="Error loading portfolio"
      >
        <span className="text-3xl">☠️</span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20 animate-fade-in">
      <SEO
        title="Portfolio | Farkhan Azmi"
        description="Explore web, mobile, and software projects by Farkhan Azmi, a software engineer."
        path="/portfolio"
      />
      {/* Header */}
      <section className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold text-white">Portfolio</h1>
        <p className="text-neutral-400 max-w-2xl">
          A collection of projects, apps, and experiments I've worked on.
        </p>
      </section>

      {/* Projects Grid */}
      <section aria-label="Portfolio projects">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.portfolio.map((item, index) => (
            <PortfolioCard
              key={`${item.title}-${index}`}
              item={{
                ...item,
                image: item.image ?? PORTFOLIO_IMAGES[item.title],
              }}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
});

Portfolio.displayName = "Portfolio";

export default Portfolio;
